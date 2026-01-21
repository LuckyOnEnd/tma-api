"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RewardService = void 0;
const common_1 = require("@nestjs/common");
const reward_schema_1 = require("./reward.schema");
const date_helper_service_1 = require("../services/date-helper.service");
const user_balance_service_1 = require("../services/user-balance.service");
const bot_service_1 = require("../bot/bot.service");
const reward_repository_1 = require("./reward.repository");
const user_reward_repository_1 = require("./user-reward.repository");
const dust_transaction_repository_1 = require("../dust-transaction/dust-transaction.repository");
const dust_transaction_model_1 = require("../models/dust-transaction.model");
let RewardService = class RewardService {
    constructor(rewardRepository, userRewardRepository, dateHelperService, botService, userBalanceService, dustTransactionRepository) {
        this.rewardRepository = rewardRepository;
        this.userRewardRepository = userRewardRepository;
        this.dateHelperService = dateHelperService;
        this.botService = botService;
        this.userBalanceService = userBalanceService;
        this.dustTransactionRepository = dustTransactionRepository;
    }
    async processCreateUserReward(dto, reward) {
        const isAutomatic = reward.type === reward_schema_1.REWARD_COMPETITION_TYPE.AUTOMATIC;
        const userReward = await this.userRewardRepository.create({
            reward_id: dto.reward_id,
            user_id: dto.user_id,
            finished_date: isAutomatic ? this.getOpenedRewardLinkDate() : null,
        });
        if (isAutomatic) {
            const user = await this.userBalanceService.changeUserBalance(userReward.user_id, reward.points, 'balance');
            await this.dustTransactionRepository.processDustTransaction(user, { amount: reward.points }, dust_transaction_model_1.TRANSACTION_TYPE.REWARD);
        }
        return userReward;
    }
    async getUserRewards(user_id) {
        return await this.userRewardRepository.find({ user_id });
    }
    async findAllWithCache() {
        return this.rewardRepository.findAllWithCache();
    }
    async setOpenRewardLink(user_id, id) {
        const reward = await this.rewardRepository.findByIdFromCache(id);
        const userReward = await this.getUserRewardById(user_id, id);
        if (userReward) {
            await this.processOpenUserRewardLink(userReward, reward);
            return userReward;
        }
        return await this.processCreateUserReward({ user_id, reward_id: id }, reward);
    }
    async checkRewardCompetition(user_id, telegram_id, id) {
        const reward = await this.rewardRepository.findByIdFromCache(id);
        if (reward.type === reward_schema_1.REWARD_COMPETITION_TYPE.AUTOMATIC)
            throw new common_1.HttpException('This method is not allowed for automatic reward types', common_1.HttpStatus.BAD_REQUEST);
        const userReward = await this.getUserRewardById(user_id, id);
        if (!userReward)
            throw new common_1.HttpException('Before checking the user reward, the competition link must be opened', common_1.HttpStatus.BAD_REQUEST);
        if (userReward.finished_date)
            return { success: true };
        return await this.checkManualReward(reward, userReward, telegram_id);
    }
    async checkManualReward(reward, userReward, telegram_id) {
        const isComplete = await this.botService.checkUserSubscription(reward.content, telegram_id);
        if (isComplete)
            await this.setUserRewardComplete(userReward, reward);
        return { success: isComplete };
    }
    async processOpenUserRewardLink(userReward, reward) {
        if (userReward.finished_date)
            return;
        if (reward.type === reward_schema_1.REWARD_COMPETITION_TYPE.AUTOMATIC)
            await this.setUserRewardComplete(userReward, reward);
    }
    async getUserRewardById(userId, id) {
        return await this.userRewardRepository.findOne({ user_id: userId, reward_id: id });
    }
    async setUserRewardComplete(userReward, reward) {
        userReward.finished_date = this.getOpenedRewardLinkDate();
        await userReward.save({ validateBeforeSave: false });
        const user = await this.userBalanceService.changeUserBalance(userReward.user_id, reward.points, 'balance');
        await this.dustTransactionRepository.processDustTransaction(user, { amount: reward.points }, dust_transaction_model_1.TRANSACTION_TYPE.REWARD);
    }
    getOpenedRewardLinkDate() {
        return this.dateHelperService.addDateToStartDate(10, 'seconds');
    }
    async seed() {
        const reward = await this.rewardRepository.findOne({});
        if (!reward) {
            const rewards = [
                {
                    title: 'Subscribe to the Youtube channel',
                    type: reward_schema_1.REWARD_COMPETITION_TYPE.AUTOMATIC,
                    development_type: reward_schema_1.DEVELOPMENT_REWARD_TYPE.YOUTUBE,
                    points: 10000,
                    link: 'https://www.youtube.com/@EtenaInhabs',
                },
                {
                    title: 'Subscribe to the Telegram channel',
                    type: reward_schema_1.REWARD_COMPETITION_TYPE.MANUAL,
                    development_type: reward_schema_1.DEVELOPMENT_REWARD_TYPE.TELEGRAM,
                    points: 10000,
                    link: 'https://t.me/etenainhabitants',
                    content: '@etenainhabitants',
                },
                {
                    title: 'Subscribe to the Twitter channel',
                    type: reward_schema_1.REWARD_COMPETITION_TYPE.AUTOMATIC,
                    development_type: reward_schema_1.DEVELOPMENT_REWARD_TYPE.TWITTER,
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
};
exports.RewardService = RewardService;
exports.RewardService = RewardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [reward_repository_1.RewardRepository,
        user_reward_repository_1.UserRewardRepository,
        date_helper_service_1.DateHelperService,
        bot_service_1.BotService,
        user_balance_service_1.UserBalanceService,
        dust_transaction_repository_1.DustTransactionRepository])
], RewardService);
//# sourceMappingURL=reward.service.js.map