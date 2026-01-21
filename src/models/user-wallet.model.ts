import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document, Types } from 'mongoose';
import { User } from './user.model';

export type UserWalletDocument = UserWallet & Document;

@Schema()
export class UserWallet {

    @ApiProperty({example: '66c6713085d89fa569f35067', description: 'Unique Id'})
    _id: string;

    @ApiProperty({example: '0QDtAo4ggODII8jY_3X3F8qwI0UAFBWAAMih4Yo5mOSjI9f0', description: 'Wallet address'})
    @Prop({ type: String })
    address: string;

    @ApiProperty({example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user'})
    @Prop({ type: Types.ObjectId, ref: User.name, required: true })
    user_id: string;

}

export const UserWalletSchema = SchemaFactory.createForClass(UserWallet);
UserWalletSchema.index({ user_id: 1, address: 1 });