import { Document, Schema as MongooseSchema } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { User } from './user.model';

export type InviteDocument = Invite & Document;

@Schema()
export class Invite {
	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Unique Id' })
	_id: string;

	@Prop({ type: MongooseSchema.Types.ObjectId, ref: User.name })
	referrer: string;

	@Prop({ type: MongooseSchema.Types.ObjectId, ref: User.name })
	referee: string;

	@ApiProperty({ example: '2022-09-05 10:46:06.123+01', description: 'Date of the registration' })
	@Prop({ default: Date.now })
	createdAt: Date;
}

export const InviteSchema = SchemaFactory.createForClass(Invite);
