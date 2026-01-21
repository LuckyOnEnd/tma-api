import { Ctx, On, Update } from 'nestjs-telegraf';
import { TelegramInvoiceService } from '../../services/telegram-invoice.service';
import { TGContext } from '../../commons/types/telegram.type';

@Update()
export class SuccessfulPayment {
	constructor(private telegramInvoiceService: TelegramInvoiceService) {}

	@On('successful_payment')
	async onSuccessfulPayment(@Ctx() ctx: TGContext) {
		const paymentInfo = ctx.message.successful_payment;
		await this.telegramInvoiceService.processSuccessPayment(ctx.telegram.token, paymentInfo);
		await ctx.reply(
			`Payment of ${paymentInfo.total_amount} start has been successfully completed! Enjoy the game!`,
		);
	}
}
