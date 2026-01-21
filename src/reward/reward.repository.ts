import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Reward, RewardDocument } from './reward.schema';
import { FilterQuery, Model } from 'mongoose';
import { BaseCacheRepository } from '../repository/base-cache.repository';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

@Injectable()
export class RewardRepository extends BaseCacheRepository<RewardDocument> {
	constructor(
		@InjectModel(Reward.name) private readonly rewardModel: Model<RewardDocument>,
		@Inject(CACHE_MANAGER) cacheManager: Cache,
	) {
		super(rewardModel, cacheManager);
	}

	async findOne(query: FilterQuery<Reward>) {
		return this.rewardModel.findOne(query).lean().exec();
	}

	async insertMany(data: Partial<Reward>[]) {
		return this.rewardModel.insertMany(data);
	}
}
