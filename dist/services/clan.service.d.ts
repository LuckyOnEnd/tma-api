import { OnApplicationBootstrap } from '@nestjs/common';
import { Clan, CLAN_VALUE, ClanDocument } from '../models/clan.model';
import { Model } from 'mongoose';
import { BaseCacheRepository } from '../repository/base-cache.repository';
import { Cache } from 'cache-manager';
export declare class ClanService extends BaseCacheRepository<ClanDocument> implements OnApplicationBootstrap {
    private clanRepository;
    constructor(clanRepository: Model<ClanDocument>, cacheManager: Cache);
    getClanByValue(value: CLAN_VALUE): Promise<import("mongoose").Document<unknown, {}, ClanDocument> & Clan & import("mongoose").Document<unknown, any, any> & Required<{
        _id: string;
    }>>;
    private seed;
    onApplicationBootstrap(): Promise<void>;
}
