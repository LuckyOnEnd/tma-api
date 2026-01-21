import { Schema as MongooseSchema, Document } from 'mongoose';
import { DustTransaction } from './dust-transaction.model';
export type UserDocument = User & Document;
export declare enum BALANCE_RESOURCE {
    CRYSTALS = "CRYSTALS",
    DUST = "DUST"
}
export declare class User {
    _id: string;
    telegram_id: number;
    first_name: string;
    last_name: string;
    username: string;
    language_code: string;
    clan_value: string;
    balance: number;
    crystals: number;
    referrer_id: number;
    is_premium: boolean;
    createdAt: Date;
    total_earn: number;
    level: number;
    clan: string;
    energy: string;
    dustTransactions: DustTransaction[];
}
export declare const UserSchema: MongooseSchema<User, import("mongoose").Model<User, any, any, any, Document<unknown, any, User> & User & Required<{
    _id: string;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, User, Document<unknown, {}, import("mongoose").FlatRecord<User>> & import("mongoose").FlatRecord<User> & Required<{
    _id: string;
}>>;
