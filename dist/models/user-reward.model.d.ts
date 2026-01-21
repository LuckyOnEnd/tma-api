import { Document } from 'mongoose';
export type UserRewardDocument = UserReward & Document;
export declare class UserReward extends Document {
    _id: string;
    user_id: string;
    reward_id: string;
    finished_date: Date;
}
export declare const UserRewardSchema: import("mongoose").Schema<UserReward, import("mongoose").Model<UserReward, any, any, any, Document<unknown, any, UserReward> & UserReward & Required<{
    _id: string;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, UserReward, Document<unknown, {}, import("mongoose").FlatRecord<UserReward>> & import("mongoose").FlatRecord<UserReward> & Required<{
    _id: string;
}>>;
