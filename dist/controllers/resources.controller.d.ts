import { CreateDustTransactionDto } from '../models/dto/create/create-dust-transaction.dto';
import { DustTransactionService } from '../dust-transaction/dust-transaction.service';
export declare class ResourcesController {
    private dustTransactionService;
    constructor(dustTransactionService: DustTransactionService);
    addDustTransaction(req: any, dto: CreateDustTransactionDto): Promise<{
        success: boolean;
    }>;
}
