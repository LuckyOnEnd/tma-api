import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { DustTransaction, DustTransactionDocument, TRANSACTION_TYPE } from '../models/dust-transaction.model';
import { Model } from 'mongoose';
import { CreateDustTransactionDto } from '../models/dto/create/create-dust-transaction.dto';
import { User, UserDocument } from '../models/user.model';

@Injectable()
export class DustTransactionRepository {
	constructor(@InjectModel(DustTransaction.name) private dustTransactionRepository: Model<DustTransactionDocument>) {}

	private async create(user: User, dto: CreateDustTransactionDto, type: TRANSACTION_TYPE) {
		return await this.dustTransactionRepository.create({
			amount: dto.amount,
			clicks: dto.clicks,
			user_id: user._id,
			type,
		});
	}

	async processDustTransaction(user: UserDocument, dto: CreateDustTransactionDto, type: TRANSACTION_TYPE) {
		await this.create(user, dto, type);
		await this.setUserLevel(user, dto.amount);
		return { success: true };
	}

	private async setUserLevel(user: UserDocument, amount: number) {
		const total_earn = (user?.total_earn ?? 0) + amount;
		const level = this.getLevelByDust(total_earn);
		user.total_earn = total_earn;
		user.level = level;
		await user.save();
	}

	private getLevelByDust(dust: number) {
		const levels = [
			{ dust: 10000, level: 2 },
			{ dust: 100000, level: 3 },
			{ dust: 500000, level: 4 },
			{ dust: 1000000, level: 5 },
			{ dust: 3000000, level: 6 },
			{ dust: 6000000, level: 7 },
			{ dust: 10000000, level: 8 },
			{ dust: 20000000, level: 9 },
			{ dust: 50000000, level: 10 },
		];
		return levels.reduce((currentLevel, level) => (dust >= level.dust ? level.level : currentLevel), 1);
	}
}
