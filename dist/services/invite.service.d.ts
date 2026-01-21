import { QueryPaginationRequest } from '../models/request/query-pagination.request';
import { UserDocument } from '../models/user.model';
import { Model } from 'mongoose';
import { HelperService } from './helper.service';
export declare class InviteService {
    private userRepository;
    private helperService;
    constructor(userRepository: Model<UserDocument>, helperService: HelperService);
    filterUserInvites(id: string, query: QueryPaginationRequest): Promise<{
        documents: any;
        count: any;
    }>;
}
