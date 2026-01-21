import { Document, Types } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { User } from './user.model';
import { Reward } from '../reward/reward.schema';

export type UserRewardDocument = UserReward & Document;

@Schema()
export class UserReward extends Document {
	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Unique Id' })
	_id: string;

	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user' })
	@Prop({ type: Types.ObjectId, ref: User.name, required: true })
	user_id: string;

	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated reward' })
	@Prop({ type: Types.ObjectId, ref: Reward.name, required: true })
	reward_id: string;

	@ApiProperty({ example: '2022-09-05 10:46:06.123+01', description: 'Completion date and time of the reward' })
	@Prop({ type: Date })
	finished_date: Date;
}

export const UserRewardSchema = SchemaFactory.createForClass(UserReward);
