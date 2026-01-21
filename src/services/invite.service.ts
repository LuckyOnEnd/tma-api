import { Injectable } from '@nestjs/common';
import { QueryPaginationRequest } from '../models/request/query-pagination.request';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from '../models/user.model';
import { Model } from 'mongoose';
import { HelperService } from './helper.service';

@Injectable()
export class InviteService {

    constructor(
        @InjectModel(User.name) private userRepository: Model<UserDocument>,
        private helperService: HelperService
    ) {}

    async filterUserInvites(id: string, query: QueryPaginationRequest) {
        const { skip, limitValue } = this.helperService.getPaginationSkipParameter(query?.limit, query?.page)
        const result = await this.userRepository.aggregate([
            { $match: { referrer_id: id } },
            { $sort: { createdAt: -1 } },
            { $facet: {
                documents: [
                    { $skip: skip },
                    { $limit: limitValue },
                    { $project: { _id: 1, username: 1, is_premium: 1 } }
                ],
                totalCount: [
                    { $count: 'count' }
                ]
              }}
        ]).exec()
        return this.helperService.getAggregationFunctionResultObject(result)
    }
}