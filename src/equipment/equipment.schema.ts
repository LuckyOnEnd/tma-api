import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { BALANCE_RESOURCE } from '../models/user.model';

export type EquipmentDocument = Equipment & Document;
export enum EQUIPMENT_CATEGORY {
	SWORDS = 'SWORDS',
	SHIELD = 'SHIELD',
	ARMOUR = 'ARMOUR',
	AMULET = 'AMULET',
	CONSUMABLES = 'CONSUMABLES',
}
export enum BOOST_TYPE {
	EARNINGS = 'EARNINGS',
	PROTECTION = 'PROTECTION',
	PASSIVE_INCOME = 'PASSIVE_INCOME',
	STAMINA = 'STAMINA',
	RESTORATION = 'RESTORATION',
	TEMPORARY_SHIELD = 'TEMPORARY_SHIELD',
	HUNGER_RESET = 'HUNGER_RESET',
}

@Schema({ collection: 'equipment', versionKey: false })
export class Equipment extends Document {
	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Unique Id' })
	_id: string;

	@ApiProperty({ example: EQUIPMENT_CATEGORY.SWORDS, description: 'Equipment category' })
	@Prop({ type: String })
	category: EQUIPMENT_CATEGORY;

	@ApiProperty({ example: 'Wooden sword', description: 'Equipment title' })
	@Prop({ type: String })
	title: string;

	@ApiProperty({ example: 'Green Zone +2', description: 'Attribute or effect of the equipment' })
	@Prop({ type: String, nullable: true })
	attribute: string;

	@ApiProperty({ example: 1000, description: 'Price of the item in in-game currency' })
	@Prop({ type: Number })
	price: number;

	@ApiProperty({ example: 2, description: 'Equipment level' })
	@Prop({ type: Number })
	level: number;

	@ApiProperty({ example: 5, description: 'Equipment boost' })
	@Prop({ type: Number })
	boost: number;

	@ApiProperty({ example: BOOST_TYPE.EARNINGS, description: 'Equipment boost type (+10 ETENA Dust/s (green zone))' })
	@Prop({ type: String })
	boost_type: string;

	@ApiProperty({ example: BALANCE_RESOURCE.DUST, description: 'Type of resource used to purchase the equipment' })
	@Prop({ type: String })
	price_resource: string;

	@ApiProperty({ example: 'https://etena.io/image.png', description: 'Equipment image url' })
	@Prop({ type: String })
	image_url: string;
}
export const EquipmentSchema = SchemaFactory.createForClass(Equipment);
