import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Schema as MongooseSchema, Document, Types } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

export type EnergyDocument = Energy & Document;
export const MAX_ENERGY_AMOUNT = 500;
export const ENERGY_RECOVER_TIMEOUT = 30;
export const DEDUCTION_AMOUNT = -100;
export const INACCURACY_OF_MEASUREMENTS_AMOUNT = 5;

@Schema()
export class Energy {

    @ApiProperty({example: '66c6713085d89fa569f35067', description: 'Unique Id'})
    _id: string;

    @ApiProperty({example: 100, description: 'User current energy', default: MAX_ENERGY_AMOUNT})
    @Prop({ type: Number, default: MAX_ENERGY_AMOUNT })
    amount: number;

    @ApiProperty({example: '2022-09-05 10:46:06.123+01', description: 'User last transaction date'})
    @Prop({ type: Date })
    last_transaction_date: Date;

    @ApiProperty({example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user'})
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: "User", index: true })
    user_id: Types.ObjectId;

}

export const EnergySchema = SchemaFactory.createForClass(Energy);