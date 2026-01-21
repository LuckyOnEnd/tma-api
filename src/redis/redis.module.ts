import { DynamicModule, Module } from '@nestjs/common';
import { RedisService } from './redis.service';

@Module({})
export class RedisModule {
	static forRoot({ module, global = false, useFactory, inject }): DynamicModule {
		return {
			module,
			global,
			providers: [
				{
					provide: RedisService,
					useFactory,
					inject,
				},
			],
			exports: [RedisService],
		};
	}
}
