import { Document } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';

export enum REWARD_COMPETITION_TYPE {
	AUTOMATIC = 'AUTOMATIC',
	MANUAL = 'MANUAL',
}

export enum DEVELOPMENT_REWARD_TYPE {
	YOUTUBE = 'YOUTUBE',
	TELEGRAM = 'TELEGRAM',
	TWITTER = 'TWITTER',
}

export type RewardDocument = Reward & Document;

@Schema()
export class Reward extends Document {
	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Unique Id' })
	_id: string;

	@ApiProperty({ example: 'Subscribe to the Youtube channel', description: 'Reward title' })
	@Prop({ type: String })
	title: string;

	@ApiProperty({
		example: REWARD_COMPETITION_TYPE.AUTOMATIC,
		description: 'Reward competition type',
		enum: REWARD_COMPETITION_TYPE,
	})
	@Prop({ type: String })
	type: string;

	@ApiProperty({
		example: DEVELOPMENT_REWARD_TYPE.YOUTUBE,
		description: 'Development reward competition type',
		enum: DEVELOPMENT_REWARD_TYPE,
	})
	@Prop({ type: String })
	development_type: string;

	@ApiProperty({ example: 10_000, description: 'Number of etena dust for reward' })
	@Prop({ type: Number })
	points: number;

	@ApiProperty({ example: 'https://www.youtube.com/', description: 'Competition link' })
	@Prop({ type: String })
	link: string;

	@ApiProperty({ example: '48299384', description: 'Competition content ( for development )', required: false })
	@Prop({ type: String })
	content: string;

	@ApiProperty({
		example: 'https://www.google.com/youtube.png',
		description: 'Competition image link (when will AWS be connected)',
	})
	@Prop({ type: String })
	image_url: string;

	@ApiProperty({ example: '2022-09-05 10:46:06.123+01', description: 'Date of the creation' })
	@Prop({ type: Date, default: Date.now })
	createdAt: Date;
}

export const RewardSchema = SchemaFactory.createForClass(Reward);
