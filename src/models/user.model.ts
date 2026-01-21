import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Schema as MongooseSchema, Document } from 'mongoose';
import { Clan, CLAN_VALUE } from './clan.model';
import { ApiProperty } from '@nestjs/swagger';
import { Energy } from './energy.model';
import { DustTransaction } from './dust-transaction.model';

export type UserDocument = User & Document;
export enum BALANCE_RESOURCE {
	CRYSTALS = 'CRYSTALS',
	DUST = 'DUST',
}

@Schema()
export class User {
	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Unique Id' })
	_id: string;

	@ApiProperty({ example: 410112634, description: 'Telegram user identifier' })
	@Prop({ required: true, unique: true, type: Number })
	telegram_id: number;

	@ApiProperty({ example: 'Adam', description: 'User first name' })
	@Prop({ type: String })
	first_name: string;

	@ApiProperty({ example: 'Adam', description: 'User last name' })
	@Prop({ type: String })
	last_name: string;

	@ApiProperty({ example: 'etena', description: 'Telegram username' })
	@Prop({ type: String })
	username: string;

	@ApiProperty({ example: 'en', description: 'Telegram app language code' })
	@Prop({ type: String })
	language_code: string;

	@ApiProperty({ example: CLAN_VALUE.FIRE, description: 'Clan value' })
	@Prop({ type: String })
	clan_value: string;

	@ApiProperty({ example: 100_000, description: 'User dust balance' })
	@Prop({ default: 0, type: Number })
	balance: number;

	@ApiProperty({ example: 100_000, description: 'User crystals balance' })
	@Prop({ default: 0, type: Number })
	crystals: number;

	@ApiProperty({ example: 410112634, description: 'Telegram referrer user id' })
	@Prop({ type: Number })
	referrer_id: number;

	@ApiProperty({ example: true, description: 'Indicates whether the user is a Telegram premium user' })
	@Prop({ type: Boolean })
	is_premium: boolean;

	@ApiProperty({ example: '2022-09-05 10:46:06.123+01', description: 'Date of the registration' })
	@Prop({ default: Date.now })
	createdAt: Date;

	@ApiProperty({ example: 100_000, description: 'User total earn dust amount' })
	@Prop({ default: 0, type: Number })
	total_earn: number;

	@ApiProperty({ example: 3, description: 'User level' })
	@Prop({ type: Number, default: 1 })
	level: number;

	@Prop({ type: MongooseSchema.Types.ObjectId, ref: Clan.name })
	clan: string;

	@Prop({ type: MongooseSchema.Types.ObjectId, ref: Energy.name })
	energy: string;

	@Prop({ type: [{ type: MongooseSchema.Types.ObjectId, ref: DustTransaction.name }] })
	dustTransactions: DustTransaction[];
}

export const UserSchema = SchemaFactory.createForClass(User);
UserSchema.index({ referrer_id: 1, createdAt: -1 }, { sparse: true });
