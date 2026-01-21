import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { DustTransaction, DustTransactionDocument } from '../models/dust-transaction.model';
import { Model } from 'mongoose';
import { DateHelperService } from '../services/date-helper.service';

@Injectable()
export class StatisticsService {
	constructor(
		@InjectModel(DustTransaction.name) private dustTransactionRepository: Model<DustTransactionDocument>,
		private readonly dateHelperService: DateHelperService,
	) {}

	async getClanStatistics() {
		const { startDate, endDate } = this.dateHelperService.getCurrentMonthStartAndEndDate();
		return this.dustTransactionRepository.aggregate([
			{
				$match: {
					createdAt: { $gte: startDate, $lte: endDate },
				},
			},
			{
				$lookup: {
					from: 'users',
					localField: 'user_id',
					foreignField: '_id',
					as: 'user',
				},
			},
			{
				$unwind: '$user',
			},
			{
				$group: {
					_id: '$user.clan_value',
					totalAmount: { $sum: '$amount' },
					totalClicks: { $sum: '$clicks' },
					transactionCount: { $count: {} },
				},
			},
			{
				$project: {
					_id: 0,
					clan: '$_id',
					totalAmount: 1,
				},
			},
			{
				$sort: { totalAmount: -1 },
			},
		]);
	}
}
