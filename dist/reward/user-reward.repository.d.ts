import { UserReward, UserRewardDocument } from '../models/user-reward.model';
import { FilterQuery, Model } from 'mongoose';
import { CreateUserRewardDto } from '../models/dto/create/create-user-reward.dto';
export declare class UserRewardRepository {
    private readonly userRewardModel;
    constructor(userRewardModel: Model<UserRewardDocument>);
    create(dto: CreateUserRewardDto): Promise<import("mongoose").Document<unknown, {}, UserRewardDocument> & UserReward & import("mongoose").Document<unknown, any, any> & Required<{
        _id: string;
    }>>;
    find(query: FilterQuery<UserReward>): Promise<(import("mongoose").FlattenMaps<UserRewardDocument> & Required<{
        _id: string;
    }>)[]>;
    findOne(query: FilterQuery<UserReward>): Promise<import("mongoose").Document<unknown, {}, UserRewardDocument> & UserReward & import("mongoose").Document<unknown, any, any> & Required<{
        _id: string;
    }>>;
}
