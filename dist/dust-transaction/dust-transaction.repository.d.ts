import { DustTransactionDocument, TRANSACTION_TYPE } from '../models/dust-transaction.model';
import { Model } from 'mongoose';
import { CreateDustTransactionDto } from '../models/dto/create/create-dust-transaction.dto';
import { UserDocument } from '../models/user.model';
export declare class DustTransactionRepository {
    private dustTransactionRepository;
    constructor(dustTransactionRepository: Model<DustTransactionDocument>);
    private create;
    processDustTransaction(user: UserDocument, dto: CreateDustTransactionDto, type: TRANSACTION_TYPE): Promise<{
        success: boolean;
    }>;
    private setUserLevel;
    private getLevelByDust;
}
