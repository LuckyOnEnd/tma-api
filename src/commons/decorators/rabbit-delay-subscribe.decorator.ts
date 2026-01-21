import { applyDecorators } from '@nestjs/common';
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';

interface RabbitDelaySubscribeOptions {
	exchange: string;
	routingKey: string;
	queue: string;
	exchangeType?: string; // Добавляем поддержку exchangeType
	queueOptions?: Record<string, any>;
}

export function RabbitDelaySubscribe(options: RabbitDelaySubscribeOptions) {
	const { exchangeType, ...restOptions } = options;

	return applyDecorators(
		RabbitSubscribe({
			...restOptions,
		}),
	);
}
