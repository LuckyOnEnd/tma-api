import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

export type ClanDocument = Clan & Document;
export enum CLAN_VALUE {
	FIRE = 'FIRE',
	WATER = 'WATER',
	ROCK = 'ROCK',
	SPACE = 'SPACE',
}

@Schema()
export class Clan {
	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Unique Id' })
	_id: string;

	@ApiProperty({ example: CLAN_VALUE.FIRE, description: 'Clan enum value', enum: CLAN_VALUE })
	@Prop({ enum: Object.values(CLAN_VALUE) })
	value: string;

	@ApiProperty({ example: 'Flameborn', description: 'Name or description of the clan' })
	@Prop({ type: String })
	text: string;
}

export const ClanSchema = SchemaFactory.createForClass(Clan);
