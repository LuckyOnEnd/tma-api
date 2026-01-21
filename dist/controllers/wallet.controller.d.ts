import { WalletsService } from '../services/wallet.service';
export declare class WalletController {
    private walletsService;
    constructor(walletsService: WalletsService);
    getUserWallet(req: any): Promise<import("mongoose").FlattenMaps<import("../models/wallet.model").WalletDocument> & Required<{
        _id: string;
    }>>;
    generatePayload(req: any): Promise<{
        payload: string;
    }>;
    connect(req: any, body: any): Promise<{
        success: boolean;
    }>;
    disconnect(req: any): Promise<{
        success: boolean;
    }>;
}
