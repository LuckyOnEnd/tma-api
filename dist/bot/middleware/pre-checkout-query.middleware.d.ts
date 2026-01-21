import { TelegramInvoiceService } from '../../services/telegram-invoice.service';
import { TGContext } from '../../commons/types/telegram.type';
export declare class PreCheckoutQuery {
    private telegramInvoiceService;
    constructor(telegramInvoiceService: TelegramInvoiceService);
    onPreCheckoutQuery(ctx: TGContext): Promise<void>;
}
