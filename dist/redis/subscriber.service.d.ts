import { OnModuleInit } from '@nestjs/common';
import { RedisService } from './redis.service';
export declare class SubscriberService implements OnModuleInit {
    private readonly redisService;
    private readonly logger;
    private readonly CHECKER_CHANNEL;
    constructor(redisService: RedisService);
    onModuleInit(): Promise<void>;
}
