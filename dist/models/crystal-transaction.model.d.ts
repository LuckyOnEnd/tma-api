import { Document, Schema as MongooseSchema, Types } from 'mongoose';
export type CrystalTransactionDocument = CrystalTransaction & Document;
export declare enum CRYSTAL_TRANSACTION_TYPE {
    STARTS = "STARTS",
    CRYPTO = "CRYPTO"
}
export declare class CrystalTransaction {
    _id: string;
    amount: number;
    type: string;
    telegram_invoice_id: Types.ObjectId;
    user_id: string;
}
export declare const CrystalTransactionSchema: MongooseSchema<CrystalTransaction, import("mongoose").Model<CrystalTransaction, any, any, any, Document<unknown, any, CrystalTransaction> & CrystalTransaction & Required<{
    _id: string;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, CrystalTransaction, Document<unknown, {}, import("mongoose").FlatRecord<CrystalTransaction>> & import("mongoose").FlatRecord<CrystalTransaction> & Required<{
    _id: string;
}>>;
