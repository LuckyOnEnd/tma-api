import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document, Schema as MongooseSchema, Types } from 'mongoose';
import { TelegramInvoice } from './telegram-invoice.model';
import { User } from './user.model';

export type CrystalTransactionDocument = CrystalTransaction & Document;
export enum CRYSTAL_TRANSACTION_TYPE {
	STARTS = 'STARTS',
	CRYPTO = 'CRYPTO',
}

@Schema()
export class CrystalTransaction {
	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Unique Id' })
	_id: string;

	@ApiProperty({ example: 100, description: 'Number of purchased crystals' })
	@Prop({ type: Number })
	amount: number;

	@ApiProperty({ example: CRYSTAL_TRANSACTION_TYPE.STARTS, description: 'Crystal transaction type' })
	@Prop({ type: String })
	type: string;

	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated telegram invoice' })
	@Prop({ type: MongooseSchema.Types.ObjectId, ref: TelegramInvoice.name })
	telegram_invoice_id: Types.ObjectId;

	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user' })
	@Prop({ type: MongooseSchema.Types.ObjectId, ref: User.name })
	user_id: string;
}
export const CrystalTransactionSchema = SchemaFactory.createForClass(CrystalTransaction);
