import { QueryPaginationRequest } from '../models/request/query-pagination.request';
import { InviteService } from '../services/invite.service';
export declare class InviteController {
    private inviteService;
    constructor(inviteService: InviteService);
    filterUserInvites(req: any, query: QueryPaginationRequest): Promise<{
        documents: any;
        count: any;
    }>;
}
