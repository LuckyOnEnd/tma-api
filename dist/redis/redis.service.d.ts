import Redis from 'ioredis';
export declare class RedisService {
    private readonly logger;
    private readonly redisClient;
    constructor({ port, host }: {
        port: string;
        host: string;
    });
    get client(): Redis;
    get(key: string): Promise<string | null>;
    setValue(key: string, value: string): Promise<'OK'>;
}
