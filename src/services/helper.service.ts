import { Injectable } from '@nestjs/common';

@Injectable()
export class HelperService {

    getPaginationSkipParameter(limit: string, page: string){
        const limitValue = isNaN(parseInt(limit)) || parseInt(limit) < 0 || parseInt(limit) > 50 ? 5 : parseInt(limit);
        const pageValue =  isNaN(parseInt(page)) ? 0 : parseInt(page)
        return { skip: pageValue * limitValue, limitValue  }
    }

    getAggregationFunctionResultObject(result) {
        return { documents: result[0].documents || [], count: result[0].totalCount[0]?.count || 0 };
    }

}