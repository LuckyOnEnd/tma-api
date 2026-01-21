import { Controller, Post, Request } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { TelegramInvoiceService } from '../services/telegram-invoice.service';
import { SuccessResponse } from '../models/response/success.response';
import { JwtAuth } from '../commons/decorators/jwt-auth.decorator';

@ApiTags('Telegram invoice')
@Controller('telegram-invoice')
export class TelegramInvoiceController {
	constructor(private readonly telegramInvoiceService: TelegramInvoiceService) {}

	@Post('/')
	@ApiOperation({ summary: 'Create telegram web app invoice' })
	@ApiResponse({ status: 201, type: SuccessResponse })
	@JwtAuth()
	createWebAppInvoice(@Request() req: any) {
		return this.telegramInvoiceService.createTelegramInvoice(req?.user?._id);
	}
}
