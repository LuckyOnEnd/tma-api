import { UserService } from '../../services/user.service';
import { TGContext } from '../../commons/types/telegram.type';
import { BotService } from '../bot.service';
export declare class StartCommand {
    private readonly userService;
    private readonly botService;
    constructor(userService: UserService, botService: BotService);
    start(ctx: TGContext): Promise<void>;
    private getStartCommandOptions;
}
