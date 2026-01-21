import { CreateDustTransactionDto } from '../models/dto/create/create-dust-transaction.dto';
import { EnergyServices } from '../services/energy.service';
import { UserBalanceService } from '../services/user-balance.service';
import { DateHelperService } from '../services/date-helper.service';
import { DustTransactionRepository } from './dust-transaction.repository';
export declare class DustTransactionService {
    private dustTransactionRepository;
    private energyServices;
    private userBalanceService;
    private dateHelperService;
    constructor(dustTransactionRepository: DustTransactionRepository, energyServices: EnergyServices, userBalanceService: UserBalanceService, dateHelperService: DateHelperService);
    addDustTransaction(user_id: string, dto: CreateDustTransactionDto): Promise<{
        success: boolean;
    }>;
    private validateDustTransactionDto;
    private getAndCheckDustTransactionData;
    private getRemainingEnergyFromCachedTransaction;
    private getAllowedTransactionDust;
    private getRemainingEnergy;
}
