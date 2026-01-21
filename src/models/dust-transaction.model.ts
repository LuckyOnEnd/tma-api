import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Schema as MongooseSchema, Document, Types } from 'mongoose';

export type DustTransactionDocument = DustTransaction & Document;
export enum TRANSACTION_TYPE {
	CLICK = 'CLICK',
	REWARD = 'REWARD',
	INVITE = 'INVITE',
}

@Schema()
export class DustTransaction {
	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Unique Id' })
	_id: string;

	@ApiProperty({ example: 100, description: 'Number of earned dust' })
	@Prop({ type: Number })
	amount: number;

	@ApiProperty({ example: 15, description: 'Number of clicks' })
	@Prop({ type: Number })
	clicks: number;

	@ApiProperty({ example: TRANSACTION_TYPE.CLICK, description: 'Type of dust transaction' })
	@Prop({ type: String })
	type: TRANSACTION_TYPE;

	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user' })
	@Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User' })
	user_id: Types.ObjectId;

	@ApiProperty({ example: '2025-01-17T00:00:00Z', description: 'Creation timestamp' })
	@Prop({ type: Date, default: Date.now })
	createdAt: Date;
}
export const DustTransactionSchema = SchemaFactory.createForClass(DustTransaction);
DustTransactionSchema.index({ createdAt: 1 });
