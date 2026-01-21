import { Injectable, Logger } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService {
	private readonly logger: Logger = new Logger(RedisService.name);
	private readonly redisClient: Redis;
	// private readonly subscriberClient: Redis = null;

	constructor({ port, host }: { port: string; host: string }) {
		if (!port || !host) {
			throw Error('Redis service host/port is empty!');
		}

		this.redisClient = new Redis(Number(port), host);
		// this.subscriberClient = new Redis(Number(port), host);
	}

	get client() {
		return this.redisClient;
	}

	// get subscriber() {
	// 	return this.subscriberClient;
	// }

	async get(key: string): Promise<string | null> {
		return this.client.get(key);
	}

	async setValue(key: string, value: string): Promise<'OK'> {
		return this.client.set(key, value);
	}

	// subscribe(channel: string, callback: (message: string) => void): void {
	// 	this.subscriber.subscribe(channel, (err, count: number) => {
	// 		if (err) {
	// 			this.logger.error('Error during subscription:', err);
	// 		} else {
	// 			this.logger.log(`Subscribed to ${count} channel(s).`);
	// 		}
	// 	});
	//
	// 	this.subscriber.on('message', (subscribedChannel, message) => {
	// 		if (subscribedChannel === channel) {
	// 			callback(message);
	// 		}
	// 	});
	// }
}
