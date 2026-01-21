import { OnApplicationBootstrap } from '@nestjs/common';
import { UserRewardDocument } from '../models/user-reward.model';
import { DateHelperService } from '../services/date-helper.service';
import { UserBalanceService } from '../services/user-balance.service';
import { BotService } from '../bot/bot.service';
import { RewardRepository } from './reward.repository';
import { UserRewardRepository } from './user-reward.repository';
import { DustTransactionRepository } from '../dust-transaction/dust-transaction.repository';
export declare class RewardService implements OnApplicationBootstrap {
    private readonly rewardRepository;
    private readonly userRewardRepository;
    private readonly dateHelperService;
    private readonly botService;
    private readonly userBalanceService;
    private readonly dustTransactionRepository;
    constructor(rewardRepository: RewardRepository, userRewardRepository: UserRewardRepository, dateHelperService: DateHelperService, botService: BotService, userBalanceService: UserBalanceService, dustTransactionRepository: DustTransactionRepository);
    private processCreateUserReward;
    getUserRewards(user_id: number): Promise<(import("mongoose").FlattenMaps<UserRewardDocument> & Required<{
        _id: string;
    }>)[]>;
    findAllWithCache(): Promise<import("./reward.schema").RewardDocument[] | (import("mongoose").FlattenMaps<import("./reward.schema").RewardDocument> & Required<{
        _id: string;
    }>)[]>;
    setOpenRewardLink(user_id: string, id: string): Promise<import("mongoose").Document<unknown, {}, UserRewardDocument> & import("../models/user-reward.model").UserReward & import("mongoose").Document<unknown, any, any> & Required<{
        _id: string;
    }>>;
    checkRewardCompetition(user_id: string, telegram_id: number, id: string): Promise<{
        success: boolean;
    }>;
    private checkManualReward;
    private processOpenUserRewardLink;
    private getUserRewardById;
    private setUserRewardComplete;
    private getOpenedRewardLinkDate;
    private seed;
    onApplicationBootstrap(): Promise<void>;
}
