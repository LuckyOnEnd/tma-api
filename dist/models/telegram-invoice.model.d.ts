import { Document, Schema as MongooseSchema } from 'mongoose';
export type TelegramInvoiceDocument = TelegramInvoice & Document;
export declare enum TELEGRAM_INVOICE_STATUS {
    PENDING = "pending",
    SUCCESS = "success"
}
export declare class TelegramInvoice {
    _id: string;
    currency: string;
    total_amount: number;
    telegram_payment_charge_id: string;
    provider_payment_charge_id: string;
    status: string;
    createdAt: Date;
    user_id: string;
}
export declare const TelegramInvoiceSchema: MongooseSchema<TelegramInvoice, import("mongoose").Model<TelegramInvoice, any, any, any, Document<unknown, any, TelegramInvoice> & TelegramInvoice & Required<{
    _id: string;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, TelegramInvoice, Document<unknown, {}, import("mongoose").FlatRecord<TelegramInvoice>> & import("mongoose").FlatRecord<TelegramInvoice> & Required<{
    _id: string;
}>>;
