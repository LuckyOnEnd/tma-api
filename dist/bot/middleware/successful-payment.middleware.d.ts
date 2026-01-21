import { TelegramInvoiceService } from '../../services/telegram-invoice.service';
import { TGContext } from '../../commons/types/telegram.type';
export declare class SuccessfulPayment {
    private telegramInvoiceService;
    constructor(telegramInvoiceService: TelegramInvoiceService);
    onSuccessfulPayment(ctx: TGContext): Promise<void>;
}
