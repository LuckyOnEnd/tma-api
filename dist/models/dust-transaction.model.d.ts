import { Schema as MongooseSchema, Document, Types } from 'mongoose';
export type DustTransactionDocument = DustTransaction & Document;
export declare enum TRANSACTION_TYPE {
    CLICK = "CLICK",
    REWARD = "REWARD",
    INVITE = "INVITE"
}
export declare class DustTransaction {
    _id: string;
    amount: number;
    clicks: number;
    type: TRANSACTION_TYPE;
    user_id: Types.ObjectId;
    createdAt: Date;
}
export declare const DustTransactionSchema: MongooseSchema<DustTransaction, import("mongoose").Model<DustTransaction, any, any, any, Document<unknown, any, DustTransaction> & DustTransaction & Required<{
    _id: string;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, DustTransaction, Document<unknown, {}, import("mongoose").FlatRecord<DustTransaction>> & import("mongoose").FlatRecord<DustTransaction> & Required<{
    _id: string;
}>>;
