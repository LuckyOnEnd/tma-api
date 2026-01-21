import { Schema as MongooseSchema, Document, Types } from 'mongoose';
export type EnergyDocument = Energy & Document;
export declare const MAX_ENERGY_AMOUNT = 500;
export declare const ENERGY_RECOVER_TIMEOUT = 30;
export declare const DEDUCTION_AMOUNT = -100;
export declare const INACCURACY_OF_MEASUREMENTS_AMOUNT = 5;
export declare class Energy {
    _id: string;
    amount: number;
    last_transaction_date: Date;
    user_id: Types.ObjectId;
}
export declare const EnergySchema: MongooseSchema<Energy, import("mongoose").Model<Energy, any, any, any, Document<unknown, any, Energy> & Energy & Required<{
    _id: string;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Energy, Document<unknown, {}, import("mongoose").FlatRecord<Energy>> & import("mongoose").FlatRecord<Energy> & Required<{
    _id: string;
}>>;
