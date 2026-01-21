import { Model } from 'mongoose';
import { TelegramInvoiceDocument } from '../models/telegram-invoice.model';
import { CrystalTransactionService } from './crystal-transaction.service';
import type { SuccessfulPayment } from '@telegraf/types/payment';
import { BotService } from '../bot/bot.service';
export declare class TelegramInvoiceService {
    private readonly telegramInvoiceRepository;
    private readonly crystalTransactionService;
    private readonly botService;
    constructor(telegramInvoiceRepository: Model<TelegramInvoiceDocument>, crystalTransactionService: CrystalTransactionService, botService: BotService);
    createTelegramInvoice(user_id: string): Promise<string>;
    processSuccessPayment(token: string, invoiceData: SuccessfulPayment): Promise<{
        success: boolean;
    }>;
    processPreCheckoutTransaction(_id: string, token: string): Promise<boolean>;
    private updateTelegramInvoice;
    private getTelegramInvoiceById;
    private validateSuccessInvoice;
    private validateInvoiceToken;
}
