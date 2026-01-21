import { Context, Telegraf } from 'telegraf';
import { MessageObject } from '../commons/types/telegram.type';
import { AmqpMessageService } from '../rabbitmq/amqp-message.service';
import { User } from '../models/user.model';
export declare class BotService {
    private readonly bot;
    private amqpMessageService;
    private readonly logger;
    constructor(bot: Telegraf<Context>, amqpMessageService: AmqpMessageService);
    createWebAppInvoice(_id: string): Promise<string>;
    checkUserSubscription(chanelId: string, userId: number): Promise<boolean>;
    sendMessage(user: User, data: MessageObject): Promise<void>;
    processSendDelayedMessage(data: MessageObject): Promise<void>;
    private handleBotTooManyRequests;
}
