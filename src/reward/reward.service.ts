import { HttpException, HttpStatus, Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { DEVELOPMENT_REWARD_TYPE, Reward, REWARD_COMPETITION_TYPE } from './reward.schema';
import { UserRewardDocument } from '../models/user-reward.model';
import { CreateUserRewardDto } from '../models/dto/create/create-user-reward.dto';
import { DateHelperService } from '../services/date-helper.service';
import { UserBalanceService } from '../services/user-balance.service';
import { BotService } from '../bot/bot.service';
import { RewardRepository } from './reward.repository';
import { UserRewardRepository } from './user-reward.repository';
import { DustTransactionRepository } from '../dust-transaction/dust-transaction.repository';
import { TRANSACTION_TYPE } from '../models/dust-transaction.model';

@Injectable()
export class RewardService implements OnApplicationBootstrap {
	constructor(
		private readonly rewardRepository: RewardRepository,
		private readonly userRewardRepository: UserRewardRepository,
		private readonly dateHelperService: DateHelperService,
		private readonly botService: BotService,
		private readonly userBalanceService: UserBalanceService,
		private readonly dustTransactionRepository: DustTransactionRepository,
	) {}

	private async processCreateUserReward(dto: CreateUserRewardDto, reward: Reward) {
		const isAutomatic = reward.type === REWARD_COMPETITION_TYPE.AUTOMATIC;
		const userReward = await this.userRewardRepository.create({
			reward_id: dto.reward_id,
			user_id: dto.user_id,
			finished_date: isAutomatic ? this.getOpenedRewardLinkDate() : null,
		});
		if (isAutomatic) {
			const user = await this.userBalanceService.changeUserBalance(userReward.user_id, reward.points, 'balance');
			await this.dustTransactionRepository.processDustTransaction(user, { amount: reward.points }, TRANSACTION_TYPE.REWARD);
		}
		return userReward;
	}

	async getUserRewards(user_id: number) {
		return await this.userRewardRepository.find({ user_id });
	}

	async findAllWithCache() {
		return this.rewardRepository.findAllWithCache();
	}

	async setOpenRewardLink(user_id: string, id: string) {
		const reward = await this.rewardRepository.findByIdFromCache(id);
		const userReward = await this.getUserRewardById(user_id, id);
		if (userReward) {
			await this.processOpenUserRewardLink(userReward, reward);
			return userReward;
		}
		return await this.processCreateUserReward({ user_id, reward_id: id }, reward);
	}

	async checkRewardCompetition(user_id: string, telegram_id: number, id: string) {
		const reward = await this.rewardRepository.findByIdFromCache(id);
		if (reward.type === REWARD_COMPETITION_TYPE.AUTOMATIC)
			throw new HttpException('This method is not allowed for automatic reward types', HttpStatus.BAD_REQUEST);
		const userReward = await this.getUserRewardById(user_id, id);
		if (!userReward)
			throw new HttpException(
				'Before checking the user reward, the competition link must be opened',
				HttpStatus.BAD_REQUEST,
			);
		if (userReward.finished_date) return { success: true };
		return await this.checkManualReward(reward, userReward, telegram_id);
	}

	private async checkManualReward(reward: Reward, userReward: UserRewardDocument, telegram_id: number) {
		const isComplete = await this.botService.checkUserSubscription(reward.content, telegram_id);
		if (isComplete) await this.setUserRewardComplete(userReward, reward);
		return { success: isComplete };
	}

	private async processOpenUserRewardLink(userReward: UserRewardDocument, reward: Reward) {
		if (userReward.finished_date) return;
		if (reward.type === REWARD_COMPETITION_TYPE.AUTOMATIC) await this.setUserRewardComplete(userReward, reward);
	}

	private async getUserRewardById(userId: string, id: string) {
		return await this.userRewardRepository.findOne({ user_id: userId, reward_id: id });
	}

	private async setUserRewardComplete(userReward: UserRewardDocument, reward: Reward) {
		userReward.finished_date = this.getOpenedRewardLinkDate();
		await userReward.save({ validateBeforeSave: false });
		const user = await this.userBalanceService.changeUserBalance(userReward.user_id, reward.points, 'balance');
		await this.dustTransactionRepository.processDustTransaction(user, { amount: reward.points }, TRANSACTION_TYPE.REWARD);
	}

	private getOpenedRewardLinkDate() {
		return this.dateHelperService.addDateToStartDate(10, 'seconds');
	}

	private async seed() {
		const reward = await this.rewardRepository.findOne({});
		if (!reward) {
			const rewards = [
				{
					title: 'Subscribe to the Youtube channel',
					type: REWARD_COMPETITION_TYPE.AUTOMATIC,
					development_type: DEVELOPMENT_REWARD_TYPE.YOUTUBE,
					points: 10000,
					link: 'https://www.youtube.com/@EtenaInhabs',
				},
				{
					title: 'Subscribe to the Telegram channel',
					type: REWARD_COMPETITION_TYPE.MANUAL,
					development_type: DEVELOPMENT_REWARD_TYPE.TELEGRAM,
					points: 10000,
					link: 'https://t.me/etenainhabitants',
					content: '@etenainhabitants',
				},
				{
					title: 'Subscribe to the Twitter channel',
					type: REWARD_COMPETITION_TYPE.AUTOMATIC,
					development_type: DEVELOPMENT_REWARD_TYPE.TWITTER,
					points: 10000,
					link: 'https://x.com/etenainhabs',
				},
			];
			await this.rewardRepository.insertMany(rewards);
		}
	}

	async onApplicationBootstrap() {
		await this.seed();
	}
}

/*

    async filterUserRewardsWithPagination(id: string, query: QueryPaginationRequest) {
        const { skip, limitValue } = this.helperService.getPaginationSkipParameter(query?.limit, query?.page)
        const result = await this.rewardRepository.aggregate([
            { $lookup: {
                from: this.userRewardRepository.collection.name,
                localField: '_id',
                foreignField: 'rewardId',
                as: 'userReward',
            }},
            { $match: {'userReward.userId': id} },
            { $sort: { createdAt: -1 }},
            { $facet: {
                documents: [
                    { $skip: skip },
                    { $limit: limitValue },
                    { $project: { userReward: 0 } },
                ],
                totalCount: [{ $count: 'count' }]
            }}
        ]).exec();
        return this.helperService.getAggregationFunctionResultObject(result)
    }

 */
