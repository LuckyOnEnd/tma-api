import { TelegramInvoiceService } from '../services/telegram-invoice.service';
export declare class TelegramInvoiceController {
    private readonly telegramInvoiceService;
    constructor(telegramInvoiceService: TelegramInvoiceService);
    createWebAppInvoice(req: any): Promise<string>;
}
