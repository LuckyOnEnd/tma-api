import { Reward, RewardDocument } from './reward.schema';
import { FilterQuery, Model } from 'mongoose';
import { BaseCacheRepository } from '../repository/base-cache.repository';
import { Cache } from 'cache-manager';
export declare class RewardRepository extends BaseCacheRepository<RewardDocument> {
    private readonly rewardModel;
    constructor(rewardModel: Model<RewardDocument>, cacheManager: Cache);
    findOne(query: FilterQuery<Reward>): Promise<import("mongoose").FlattenMaps<RewardDocument> & Required<{
        _id: string;
    }>>;
    insertMany(data: Partial<Reward>[]): Promise<import("mongoose").MergeType<import("mongoose").Document<unknown, {}, RewardDocument> & Reward & import("mongoose").Document<unknown, any, any> & Required<{
        _id: string;
    }>, Omit<Partial<Reward>, "_id">>[]>;
}
