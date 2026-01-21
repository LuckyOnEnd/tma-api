export declare class HelperService {
    getPaginationSkipParameter(limit: string, page: string): {
        skip: number;
        limitValue: number;
    };
    getAggregationFunctionResultObject(result: any): {
        documents: any;
        count: any;
    };
}
