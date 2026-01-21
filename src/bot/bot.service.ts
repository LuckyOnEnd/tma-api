import { HttpStatus, Injectable, Logger } from '@nestjs/common';
import { InjectBot } from 'nestjs-telegraf';
import { Context, Telegraf } from 'telegraf';
import { CRYSTALS_PRICE } from '../commons/constants/constants';
import { MessageObject } from '../commons/types/telegram.type';
import { TELEGRAM_DELAYED_EXCHANGE, TELEGRAM_DELAYED_ROUTING_KEY } from '../commons/constants/amqp';
import { AmqpMessageService } from '../rabbitmq/amqp-message.service';
import { User } from '../models/user.model';

@Injectable()
export class BotService {
	private readonly logger = new Logger(BotService.name);

	constructor(
		@InjectBot() private readonly bot: Telegraf<Context>,
		private amqpMessageService: AmqpMessageService,
	) {}

	async createWebAppInvoice(_id: string) {
		return await this.bot.telegram.createInvoiceLink({
			title: 'Crystals',
			description: 'Ohh crystals...',
			payload: _id,
			provider_token: process.env.BOT_TOKEN,
			currency: 'XTR',
			prices: [{ label: 'Buy crystals', amount: CRYSTALS_PRICE }],
		});
	}

	async checkUserSubscription(chanelId: string, userId: number) {
		try {
			const member = await this.bot.telegram.getChatMember(chanelId, userId);
			return ['member', 'administrator', 'creator'].includes(member.status);
		} catch (err) {
			this.logger.error(`Check user subscription error: ${JSON.stringify(err)}`);
			return false;
		}
	}

	async sendMessage(user: User, data: MessageObject) {
		await this.bot.telegram
			.sendMessage(user.telegram_id, data.text, data.options)
			.catch((err) => this.handleBotTooManyRequests(err));
	}

	async processSendDelayedMessage(data: MessageObject) {
		await this.bot.telegram
			.sendMessage(data.chat_id, data.text, { reply_markup: data.reply_markup, parse_mode: 'Markdown' })
			.catch((err) => this.handleBotTooManyRequests(err));
	}

	private async handleBotTooManyRequests(err) {
		const error_code = err.response?.error_code;
		if (error_code === HttpStatus.TOO_MANY_REQUESTS) {
			const retry_after = err.response?.parameters?.retry_after;
			await this.amqpMessageService.sendDelayedMessage(
				TELEGRAM_DELAYED_EXCHANGE,
				TELEGRAM_DELAYED_ROUTING_KEY,
				JSON.stringify({ ...err?.on?.payload }),
				(retry_after + 2) * 1000,
			);
			this.logger.warn(err.message);
		} else this.logger.error(err.message);
	}
}
