import { Document } from 'mongoose';
export declare enum REWARD_COMPETITION_TYPE {
    AUTOMATIC = "AUTOMATIC",
    MANUAL = "MANUAL"
}
export declare enum DEVELOPMENT_REWARD_TYPE {
    YOUTUBE = "YOUTUBE",
    TELEGRAM = "TELEGRAM",
    TWITTER = "TWITTER"
}
export type RewardDocument = Reward & Document;
export declare class Reward extends Document {
    _id: string;
    title: string;
    type: string;
    development_type: string;
    points: number;
    link: string;
    content: string;
    image_url: string;
    createdAt: Date;
}
export declare const RewardSchema: import("mongoose").Schema<Reward, import("mongoose").Model<Reward, any, any, any, Document<unknown, any, Reward> & Reward & Required<{
    _id: string;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Reward, Document<unknown, {}, import("mongoose").FlatRecord<Reward>> & import("mongoose").FlatRecord<Reward> & Required<{
    _id: string;
}>>;
