import { BotService } from '../bot/bot.service';
export declare class SubscribeService {
    private readonly botService;
    private readonly logger;
    constructor(botService: BotService);
    handleMessage(msg: string): Promise<void>;
}
