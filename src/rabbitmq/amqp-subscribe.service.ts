import { Injectable, Logger } from '@nestjs/common';
import { RabbitDelaySubscribe } from '../commons/decorators/rabbit-delay-subscribe.decorator';
import { MessageObject } from '../commons/types/telegram.type';
import { TELEGRAM_DELAYED_EXCHANGE, TELEGRAM_DELAYED_ROUTING_KEY } from '../commons/constants/amqp';
import { BotService } from '../bot/bot.service';

@Injectable()
export class SubscribeService {
	private readonly logger: Logger = new Logger(SubscribeService.name);

	constructor(private readonly botService: BotService) {}

	@RabbitDelaySubscribe({
		exchange: TELEGRAM_DELAYED_EXCHANGE,
		routingKey: TELEGRAM_DELAYED_ROUTING_KEY,
		queue: 'delayed_queue',
		exchangeType: 'x-delayed-message',
		queueOptions: {
			arguments: {
				'x-delayed-type': 'direct',
			},
		},
	})
	public async handleMessage(msg: string): Promise<void> {
		try {
			const data: MessageObject = JSON.parse(msg);
			await this.botService.processSendDelayedMessage(data);
		} catch (error) {
			this.logger.error(
				`HANDLE MESSAGE error Code: ${error?.statusCode} | Message: ${error?.message}`,
				error.stack,
			);
		}
	}
}
