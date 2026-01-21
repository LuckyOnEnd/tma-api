import { Model } from 'mongoose';
import { UserWallet, UserWalletDocument } from '../models/user-wallet.model';
export declare class UserWalletService {
    private userWalletRepository;
    constructor(userWalletRepository: Model<UserWalletDocument>);
    private create;
    processAddUserWallet(user_id: string, address: string): Promise<(import("mongoose").Document<unknown, {}, UserWalletDocument> & UserWallet & import("mongoose").Document<unknown, any, any> & Required<{
        _id: string;
    }>) | (import("mongoose").FlattenMaps<UserWalletDocument> & Required<{
        _id: string;
    }>)>;
    private getUserWallet;
}
