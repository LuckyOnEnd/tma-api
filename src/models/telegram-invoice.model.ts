import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document, Schema as MongooseSchema, Types } from 'mongoose';
import { User } from './user.model';

export type TelegramInvoiceDocument = TelegramInvoice & Document;
export enum TELEGRAM_INVOICE_STATUS {
    PENDING = 'pending',
    SUCCESS = 'success',
}

@Schema()
export class TelegramInvoice {

    @ApiProperty({example: '66c6713085d89fa569f35067', description: 'Unique Id'})
    _id: string;

    @ApiProperty({ description: 'Currency used for the payment', example: 'XTR' })
    @Prop({ type: String })
    currency: string;

    @ApiProperty({ description: 'Total amount of payment', example: 20 })
    @Prop({ type: Number })
    total_amount: number;

    @ApiProperty({ description: 'Telegram payment charge id', example: 'TZILmofr-xqZJ7nMrtrZu7cjHmzB' })
    @Prop({ type: String })
    telegram_payment_charge_id: string;

    @ApiProperty({ description: 'Provider payment charge id', example: '5000328209_11' })
    @Prop({ type: String })
    provider_payment_charge_id: string;

    @ApiProperty({ description: 'Provider payment status', example: TELEGRAM_INVOICE_STATUS.PENDING, enum: TELEGRAM_INVOICE_STATUS })
    @Prop({ type: String, default: TELEGRAM_INVOICE_STATUS.PENDING })
    status: string;

    @ApiProperty({ description: 'Date when the payment was created', example: '2024-10-08T12:34:56.789Z' })
    @Prop({ default: Date.now })
    createdAt: Date;

    @ApiProperty({example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user'})
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: User.name })
    user_id: string;


}
export const TelegramInvoiceSchema = SchemaFactory.createForClass(TelegramInvoice);
TelegramInvoiceSchema.index({ status: 1, createdAt: 1 });