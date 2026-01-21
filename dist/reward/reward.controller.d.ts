import { RewardService } from './reward.service';
import { UserReward } from '../models/user-reward.model';
export declare class RewardController {
    private rewardService;
    constructor(rewardService: RewardService);
    getAllRewards(): Promise<import("./reward.schema").RewardDocument[] | (import("mongoose").FlattenMaps<import("./reward.schema").RewardDocument> & Required<{
        _id: string;
    }>)[]>;
    getUserRewards(req: any): Promise<(import("mongoose").FlattenMaps<import("../models/user-reward.model").UserRewardDocument> & Required<{
        _id: string;
    }>)[]>;
    setOpenRewardLink(req: any, id: string): Promise<import("mongoose").Document<unknown, {}, import("../models/user-reward.model").UserRewardDocument> & UserReward & import("mongoose").Document<unknown, any, any> & Required<{
        _id: string;
    }>>;
    checkRewardCompetition(req: any, id: string): Promise<{
        success: boolean;
    }>;
}
