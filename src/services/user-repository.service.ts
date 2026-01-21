import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from '../models/user.model';
import { FilterQuery, Model, ProjectionType } from 'mongoose';

@Injectable()
export class UserRepositoryService {
	constructor(@InjectModel(User.name) private userRepository: Model<UserDocument>) {}

	async findOne(query: FilterQuery<User>, select: ProjectionType<User>) {
		return this.userRepository.findOne(query, select).lean().exec();
	}
}
