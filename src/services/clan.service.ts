import { HttpException, HttpStatus, Inject, Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Clan, CLAN_VALUE, ClanDocument } from '../models/clan.model';
import { Model } from 'mongoose';
import { BaseCacheRepository } from '../repository/base-cache.repository';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

@Injectable()
export class ClanService extends BaseCacheRepository<ClanDocument> implements OnApplicationBootstrap {
	constructor(
		@InjectModel(Clan.name) private clanRepository: Model<ClanDocument>,
		@Inject(CACHE_MANAGER) cacheManager: Cache,
	) {
		super(clanRepository, cacheManager);
	}

	async getClanByValue(value: CLAN_VALUE) {
		const clan = await this.clanRepository.findOne({ value });
		if (!clan) throw new HttpException('No Clan Found', HttpStatus.NOT_FOUND);
		return clan;
	}

	private async seed() {
		const clan = await this.clanRepository.findOne();
		if (!clan) {
			const clans = [
				{ value: CLAN_VALUE.WATER, text: 'The Tideseekers' },
				{ value: CLAN_VALUE.FIRE, text: 'Flameborn' },
				{ value: CLAN_VALUE.ROCK, text: 'Terraguardians' },
				{ value: CLAN_VALUE.SPACE, text: 'The Voidwalkers' },
			];
			await this.clanRepository.insertMany(clans);
		}
	}

	async onApplicationBootstrap() {
		await this.seed();
	}
}
