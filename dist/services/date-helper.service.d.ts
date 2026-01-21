import { DurationInputArg2 } from 'moment';
export declare class DateHelperService {
    addDateToStartDate(amount: number, unit: DurationInputArg2): Date;
    getTimeDiffFromNow(date: Date, unit: DurationInputArg2): number;
    getCurrentMonthStartAndEndDate(): {
        startDate: Date;
        endDate: Date;
    };
}
