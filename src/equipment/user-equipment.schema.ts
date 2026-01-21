import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document, Types } from 'mongoose';
import { User } from '../models/user.model';
import { Equipment } from './equipment.schema';

export type UserEquipmentDocument = UserEquipment & Document;
export enum EQUIPMENT_SLOT {
	INVENTORY = 'INVENTORY',
	BACKPACK = 'BACKPACK',
	MAIN = 'MAIN',
}

@Schema({ collection: 'user_equipment' })
export class UserEquipment extends Document {
	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Unique Id' })
	_id: string;

	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user' })
	@Prop({ type: Types.ObjectId, ref: User.name, required: true })
	user_id: string;

	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated equipment_' })
	@Prop({ type: Types.ObjectId, ref: Equipment.name, required: true })
	equipment_id: string;

	@ApiProperty({
		example: EQUIPMENT_SLOT.INVENTORY,
		description:
			'Where item can be stored in an inventory slot, a backpack slot, or the primary slot for active use.',
	})
	@Prop({ type: String, default: EQUIPMENT_SLOT.INVENTORY })
	slot: string;

	equipment: Equipment;
}
export const UserEquipmentSchema = SchemaFactory.createForClass(UserEquipment);
