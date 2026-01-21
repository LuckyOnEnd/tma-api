import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { TELEGRAM_INVOICE_STATUS, TelegramInvoice, TelegramInvoiceDocument } from '../models/telegram-invoice.model';
import { CrystalTransactionService } from './crystal-transaction.service';
import type { SuccessfulPayment } from '@telegraf/types/payment';
import { BotService } from '../bot/bot.service';
import { CRYSTALS_PRICE } from '../commons/constants/constants';

@Injectable()
export class TelegramInvoiceService {
	constructor(
		@InjectModel(TelegramInvoice.name) private readonly telegramInvoiceRepository: Model<TelegramInvoiceDocument>,
		private readonly crystalTransactionService: CrystalTransactionService,
		private readonly botService: BotService,
	) {}

	async createTelegramInvoice(user_id: string) {
		const invoice = await this.telegramInvoiceRepository.create({
			user_id,
			currency: 'XTR',
			total_amount: CRYSTALS_PRICE,
		});
		return await this.botService.createWebAppInvoice(invoice._id);
	}

	async processSuccessPayment(token: string, invoiceData: SuccessfulPayment) {
		this.validateSuccessInvoice(token, invoiceData);
		const invoice = await this.getTelegramInvoiceById(invoiceData.invoice_payload);
		if (invoice.status === TELEGRAM_INVOICE_STATUS.SUCCESS)
			throw new HttpException(
				'Invoice has already been processed successfully and cannot be modified.',
				HttpStatus.BAD_REQUEST,
			);
		await this.updateTelegramInvoice(invoice, invoiceData);
		await this.crystalTransactionService.addUserCrystals(invoice);
		return { success: true };
	}

	async processPreCheckoutTransaction(_id: string, token: string) {
		this.validateInvoiceToken(token);
		const invoice = await this.telegramInvoiceRepository.findById(_id, { _id: 1, status: 1 }).lean().exec();
		return !!invoice && invoice.status === TELEGRAM_INVOICE_STATUS.PENDING;
	}

	private async updateTelegramInvoice(invoice: TelegramInvoiceDocument, invoiceData: SuccessfulPayment) {
		invoice.telegram_payment_charge_id = invoiceData.telegram_payment_charge_id;
		invoice.provider_payment_charge_id = invoiceData.provider_payment_charge_id;
		invoice.status = TELEGRAM_INVOICE_STATUS.SUCCESS;
		await invoice.save({ validateBeforeSave: false });
	}

	private async getTelegramInvoiceById(_id: string) {
		const invoice = await this.telegramInvoiceRepository
			.findById(_id, { user_id: 1, status: 1, total_amount: 1 })
			.exec();
		if (!invoice) throw new HttpException(`Invoice with this id: ${_id} not found`, HttpStatus.NOT_FOUND);
		return invoice;
	}

	private validateSuccessInvoice(token: string, invoice: SuccessfulPayment) {
		this.validateInvoiceToken(token);
		if (!invoice.invoice_payload) throw new HttpException('Missing invoice request', HttpStatus.BAD_REQUEST);
		if (!invoice.telegram_payment_charge_id || !invoice.provider_payment_charge_id)
			throw new HttpException(
				'telegram_payment_charge_id or provider_payment_charge_id is missing',
				HttpStatus.BAD_REQUEST,
			);
		if (invoice.currency !== 'XTR') throw new HttpException('Wrong invoice currency', HttpStatus.BAD_REQUEST);
		if (invoice.total_amount !== CRYSTALS_PRICE)
			throw new HttpException('Wrong invoice amount', HttpStatus.BAD_REQUEST);
	}

	private validateInvoiceToken(token: string) {
		if (!token || token !== process.env.BOT_TOKEN)
			throw new HttpException('Wrong token data', HttpStatus.BAD_REQUEST);
	}
}
