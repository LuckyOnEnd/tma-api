import { Model } from 'mongoose';
import { WalletDocument } from '../models/wallet.model';
import { WalletProofService } from './wallet-proof.service';
import { WalletPayloadService } from './wallet-payload.service';
import { UserWalletService } from './user-wallet.service';
export declare class WalletsService {
    private walletRepository;
    private walletProofService;
    private walletPayloadService;
    private userWalletService;
    constructor(walletRepository: Model<WalletDocument>, walletProofService: WalletProofService, walletPayloadService: WalletPayloadService, userWalletService: UserWalletService);
    getUserWallet(user_id: string): Promise<import("mongoose").FlattenMaps<WalletDocument> & Required<{
        _id: string;
    }>>;
    private create;
    processGeneratePayload(user_id: string): Promise<{
        payload: string;
    }>;
    connect(user_id: string, data: any): Promise<{
        success: boolean;
    }>;
    disconnect(user_id: string): Promise<{
        success: boolean;
    }>;
    private deleteUserWallet;
    private getUserWalletById;
}
