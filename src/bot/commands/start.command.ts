import { Ctx, Start, Update } from 'nestjs-telegraf';
import { UserService } from '../../services/user.service';
import { TGContext } from '../../commons/types/telegram.type';
import { BotService } from '../bot.service';

@Update()
export class StartCommand {
	constructor(
		private readonly userService: UserService,
		private readonly botService: BotService,
	) {}

	@Start()
	async start(@Ctx() ctx: TGContext): Promise<void> {
		const startPayload = ctx.startPayload;
		const user = await this.userService.processUserData(ctx.message.from, startPayload);
		await this.botService.sendMessage(user, {
			text: 'Begin your journey',
			options: this.getStartCommandOptions(),
		});
	}

	private getStartCommandOptions() {
		return {
			reply_markup: {
				inline_keyboard: [
					[
						{
							text: 'Etena App',
							web_app: {
								url: process.env.WEB_APP_URL,
							},
						},
					],
				],
			},
		};
	}
}
