import { DustTransactionDocument } from '../models/dust-transaction.model';
import { Model } from 'mongoose';
import { DateHelperService } from '../services/date-helper.service';
export declare class StatisticsService {
    private dustTransactionRepository;
    private readonly dateHelperService;
    constructor(dustTransactionRepository: Model<DustTransactionDocument>, dateHelperService: DateHelperService);
    getClanStatistics(): Promise<any[]>;
}
