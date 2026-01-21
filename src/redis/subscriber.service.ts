import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { RedisService } from './redis.service';

@Injectable()
export class SubscriberService implements OnModuleInit {
	private readonly logger: Logger = new Logger(SubscriberService.name);
	private readonly CHECKER_CHANNEL = 'CHECKER_CHANNEL';

	constructor(private readonly redisService: RedisService) {}

	async onModuleInit() {
		// this.redisService.subscribe(this.CHECKER_CHANNEL, async (message) => {
		// 	await this.stopGameCheck(message);
		// });
	}
}
