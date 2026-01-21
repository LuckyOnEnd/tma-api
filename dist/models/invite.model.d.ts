import { Document, Schema as MongooseSchema } from 'mongoose';
export type InviteDocument = Invite & Document;
export declare class Invite {
    _id: string;
    referrer: string;
    referee: string;
    createdAt: Date;
}
export declare const InviteSchema: MongooseSchema<Invite, import("mongoose").Model<Invite, any, any, any, Document<unknown, any, Invite> & Invite & Required<{
    _id: string;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Invite, Document<unknown, {}, import("mongoose").FlatRecord<Invite>> & import("mongoose").FlatRecord<Invite> & Required<{
    _id: string;
}>>;
