import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document, Types } from 'mongoose';
import { User } from './user.model';

export const PAYLOAD_TTL = 600;
export const PROOF_TTL = 600;

export type WalletDocument = Wallet & Document;
export enum WALLET_CONNECTION_STATUS {
    PENDING = 'pending',
    SUCCESS = 'success',
}

@Schema()
export class Wallet {

    @ApiProperty({example: '66c6713085d89fa569f35067', description: 'Unique Id'})
    _id: string;

    @ApiProperty({example: '0QDtAo4ggODII8jY_3X3F8qwI0UAFBWAAMih4Yo5mOSjI9f0', description: 'Wallet address'})
    @Prop({ type: String })
    address: string;

    @ApiProperty({example: 'hex_payload', description: 'Proof payload'})
    @Prop({ type: String })
    payload: string;

    @ApiProperty({example: WALLET_CONNECTION_STATUS.SUCCESS, description: 'Wallet connection status'})
    @Prop({ type: String, default: WALLET_CONNECTION_STATUS.PENDING })
    connection_status: string;

    @ApiProperty({example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user'})
    @Prop({ type: Types.ObjectId, ref: User.name, required: true, index: true })
    user_id: string;
}

export const WalletSchema = SchemaFactory.createForClass(Wallet);
