import { Document } from 'mongoose';
export declare const PAYLOAD_TTL = 600;
export declare const PROOF_TTL = 600;
export type WalletDocument = Wallet & Document;
export declare enum WALLET_CONNECTION_STATUS {
    PENDING = "pending",
    SUCCESS = "success"
}
export declare class Wallet {
    _id: string;
    address: string;
    payload: string;
    connection_status: string;
    user_id: string;
}
export declare const WalletSchema: import("mongoose").Schema<Wallet, import("mongoose").Model<Wallet, any, any, any, Document<unknown, any, Wallet> & Wallet & Required<{
    _id: string;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Wallet, Document<unknown, {}, import("mongoose").FlatRecord<Wallet>> & import("mongoose").FlatRecord<Wallet> & Required<{
    _id: string;
}>>;
