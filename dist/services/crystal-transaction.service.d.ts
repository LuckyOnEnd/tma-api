import { Model } from 'mongoose';
import { CrystalTransactionDocument } from '../models/crystal-transaction.model';
import { UserBalanceService } from './user-balance.service';
import { TelegramInvoice } from '../models/telegram-invoice.model';
export declare class CrystalTransactionService {
    private crystalTransactionRepository;
    private userBalanceService;
    constructor(crystalTransactionRepository: Model<CrystalTransactionDocument>, userBalanceService: UserBalanceService);
    private create;
    addUserCrystals(invoice: TelegramInvoice): Promise<{
        success: boolean;
    }>;
    private getCrystalTransactionDto;
}
