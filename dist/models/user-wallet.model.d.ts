import { Document } from 'mongoose';
export type UserWalletDocument = UserWallet & Document;
export declare class UserWallet {
    _id: string;
    address: string;
    user_id: string;
}
export declare const UserWalletSchema: import("mongoose").Schema<UserWallet, import("mongoose").Model<UserWallet, any, any, any, Document<unknown, any, UserWallet> & UserWallet & Required<{
    _id: string;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, UserWallet, Document<unknown, {}, import("mongoose").FlatRecord<UserWallet>> & import("mongoose").FlatRecord<UserWallet> & Required<{
    _id: string;
}>>;
