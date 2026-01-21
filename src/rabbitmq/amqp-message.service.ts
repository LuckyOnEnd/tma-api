import { Injectable, Logger } from '@nestjs/common';
import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';

@Injectable()
export class AmqpMessageService {
	private readonly logger: Logger = new Logger(AmqpMessageService.name);

	constructor(private readonly amqpConnection: AmqpConnection) {}

	async sendDelayedMessage(exchange: string, routingKey: string, message: any, delay: number) {
		try {
			await this.amqpConnection.publish(exchange, routingKey, message, {
				headers: { 'x-delay': delay },
			});
		} catch (error) {
			this.logger.error(`Failed to send delayed message: ${error.message}`);
		}
	}
}
