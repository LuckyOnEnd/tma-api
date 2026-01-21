import { Context } from 'telegraf';
import { CallbackQuery } from 'telegraf/typings/core/types/typegram';
import { Update } from '@telegraf/types/update';
import type { PreCheckoutQuery, SuccessfulPayment } from '@telegraf/types/payment';
import { Message } from '@telegraf/types/message';
export type TGContext = Context & {
    callbackQuery: CallbackQuery.DataQuery & {
        data: string;
    };
    startPayload: string;
    update: Update & {
        pre_checkout_query: PreCheckoutQuery;
    };
    message: Message & {
        successful_payment: SuccessfulPayment;
    };
};
export interface TgUser {
    id: string;
    first_name: string;
    last_name: string;
    username: string;
    language_code: string;
    allows_write_to_pm: boolean;
}
interface ReplyMarkup {
    remove_keyboard: boolean;
    inline_keyboard: InlineKeyboardButton[][];
}
interface InlineKeyboardButton {
    text: string;
    callback_data: string;
}
export interface MessageObject {
    chat_id?: number;
    message_id?: number;
    reply_markup?: ReplyMarkup;
    text: string;
    options: any;
}
export {};
