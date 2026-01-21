import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { UserReward, UserRewardDocument } from '../models/user-reward.model';
import { FilterQuery, Model } from 'mongoose';
import { CreateUserRewardDto } from '../models/dto/create/create-user-reward.dto';

@Injectable()
export class UserRewardRepository {
	constructor(@InjectModel(UserReward.name) private readonly userRewardModel: Model<UserRewardDocument>) {}

	async create(dto: CreateUserRewardDto) {
		return this.userRewardModel.create(dto);
	}

	async find(query: FilterQuery<UserReward>) {
		return this.userRewardModel.find(query, { _id: 1, reward_id: 1, finished_date: 1 }).lean().exec();
	}

	async findOne(query: FilterQuery<UserReward>) {
		return this.userRewardModel.findOne(query).exec();
	}
}
