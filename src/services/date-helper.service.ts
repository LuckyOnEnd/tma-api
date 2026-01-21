import { Injectable } from '@nestjs/common';
import * as moment from 'moment';
import { DurationInputArg2 } from 'moment';

@Injectable()
export class DateHelperService {
	addDateToStartDate(amount: number, unit: DurationInputArg2) {
		return moment().add(amount, unit).toDate();
	}

	getTimeDiffFromNow(date: Date, unit: DurationInputArg2) {
		return moment().diff(date, unit);
	}

	getCurrentMonthStartAndEndDate() {
		const startDate = moment().startOf('month').toDate();
		const endDate = moment().endOf('month').toDate();
		return { startDate, endDate };
	}
}
