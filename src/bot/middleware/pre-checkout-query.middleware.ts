import { Ctx, On, Update } from 'nestjs-telegraf';
import { TelegramInvoiceService } from '../../services/telegram-invoice.service';
import { TGContext } from '../../commons/types/telegram.type';

@Update()
export class PreCheckoutQuery {
	constructor(private telegramInvoiceService: TelegramInvoiceService) {}

	@On('pre_checkout_query')
	async onPreCheckoutQuery(@Ctx() ctx: TGContext) {
		const is_ok = await this.telegramInvoiceService.processPreCheckoutTransaction(
			ctx.update?.pre_checkout_query?.invoice_payload,
			ctx.telegram.token,
		);
		await ctx.answerPreCheckoutQuery(is_ok);
	}
}
