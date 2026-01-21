import { Module } from '@nestjs/common';
import { BotService } from './bot.service';
import { UserModule } from '../modules/user.module';
import { TelegramInvoiceService } from '../services/telegram-invoice.service';
import { TelegramInvoiceController } from '../controllers/telegram-invoice.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { TelegramInvoice, TelegramInvoiceSchema } from '../models/telegram-invoice.model';
import { ResourcesModule } from '../modules/resources.module';
import { StartCommand } from './commands/start.command';
import { PreCheckoutQuery } from './middleware/pre-checkout-query.middleware';
import { SuccessfulPayment } from './middleware/successful-payment.middleware';
import { RabbitmqConfigureModule } from '../rabbitmq/rabbitmq-configure.module';

@Module({
	providers: [BotService, TelegramInvoiceService, StartCommand, PreCheckoutQuery, SuccessfulPayment],
	imports: [
		MongooseModule.forFeature([{ name: TelegramInvoice.name, schema: TelegramInvoiceSchema }]),
		UserModule,
		ResourcesModule,
		RabbitmqConfigureModule,
	],
	controllers: [TelegramInvoiceController],
	exports: [BotService],
})
export class BotModule {}
