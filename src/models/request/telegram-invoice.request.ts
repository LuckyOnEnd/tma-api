import { ApiProperty } from '@nestjs/swagger';

export class TelegramInvoiceRequest {
	@ApiProperty({ description: 'Currency used for the payment', example: 'XTR' })
	readonly currency: string;

	@ApiProperty({ description: 'Total amount of payment', example: 20 })
	readonly total_amount: number;

	@ApiProperty({ description: 'Telegram payment charge id', example: 'TZILmofr-xqZJ7nMrtrZu7cjHmzB' })
	readonly telegram_payment_charge_id: string;

	@ApiProperty({ description: 'Provider payment charge id', example: '5000328209_11' })
	readonly provider_payment_charge_id: string;

	@ApiProperty({ description: 'Provider payment charge payload', example: '5000328209_11' })
	readonly invoice_payload: string;
}
