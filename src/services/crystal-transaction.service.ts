import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
	CRYSTAL_TRANSACTION_TYPE,
	CrystalTransaction,
	CrystalTransactionDocument,
} from '../models/crystal-transaction.model';
import { UserBalanceService } from './user-balance.service';
import { CreateCrystalTransactionDto } from '../models/dto/create/create-crystal-transaction.dto';
import { TelegramInvoice } from '../models/telegram-invoice.model';

@Injectable()
export class CrystalTransactionService {
	constructor(
		@InjectModel(CrystalTransaction.name) private crystalTransactionRepository: Model<CrystalTransactionDocument>,
		private userBalanceService: UserBalanceService,
	) {}

	private async create(dto: CreateCrystalTransactionDto) {
		return await this.crystalTransactionRepository.create({
			amount: dto.amount,
			type: dto.type,
			user_id: dto.user_id,
			telegram_invoice_id: dto.telegram_invoice_id,
		});
	}

	async addUserCrystals(invoice: TelegramInvoice) {
		const data = this.getCrystalTransactionDto(invoice);
		const crystalTransaction = await this.create(data);
		await this.userBalanceService.changeUserBalance(
			crystalTransaction.user_id,
			crystalTransaction.amount,
			'crystals',
		);
		return { success: true };
	}

	private getCrystalTransactionDto(invoice: TelegramInvoice) {
		return {
			amount: invoice.total_amount,
			type: CRYSTAL_TRANSACTION_TYPE.STARTS,
			user_id: invoice.user_id,
			telegram_invoice_id: invoice._id,
		};
	}
}
