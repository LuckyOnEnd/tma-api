import { forwardRef, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';
import { AmqpMessageService } from './amqp-message.service';
import { BotModule } from '../bot/bot.module';
import { SubscribeService } from './amqp-subscribe.service';

@Module({
	imports: [
		RabbitMQModule.forRootAsync(RabbitMQModule, {
			imports: [ConfigModule],
			useFactory: async (configService: ConfigService) => ({
				exchanges: [
					{
						name: 'delayed_exchange',
						type: 'x-delayed-message',
						options: {
							durable: true,
							arguments: {
								'x-delayed-type': 'direct',
							},
						},
					},
				],
				uri:
					'amqp://' +
					configService.get<string>('RMQ_USER') +
					':' +
					configService.get<string>('RMQ_PASS') +
					'@' +
					configService.get<string>('RMQ_HOST') +
					':' +
					configService.get<string>('RMQ_PORT'),
				connectionInitOptions: { wait: false },
				enableControllerDiscovery: true,
			}),
			inject: [ConfigService],
		}),
		forwardRef(() => BotModule),
	],
	providers: [AmqpMessageService, SubscribeService],
	exports: [RabbitMQModule, AmqpMessageService],
})
export class RabbitmqConfigureModule {}
