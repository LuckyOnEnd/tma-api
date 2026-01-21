import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from '../models/user.model';
import { Model } from 'mongoose';
import { UserRepositoryService } from './user-repository.service';

@Injectable()
export class UserBalanceService {
	constructor(
		@InjectModel(User.name) private userRepository: Model<UserDocument>,
		private readonly userRepositoryService: UserRepositoryService,
	) {}

	async changeUserBalance(_id: string, amount: number, field: 'balance' | 'crystals') {
		const user = await this.updateUserBalance(_id, amount, field);
		await this.checkNegativeBalance(user, field);
		return user;
	}

	async setUserBalance(user: UserDocument, amount: number) {
		user.balance = Math.max(user.balance + amount, 0);
		return await user.save({ validateBeforeSave: false });
	}

	private async updateUserBalance(_id: string, amount: number, field: string) {
		const user = await this.userRepository
			.findByIdAndUpdate(_id, { $inc: { [field]: amount } }, { new: true, select: { _id: 1, balance: 1 } })
			.exec();
		if (!user) throw new HttpException(`User with this id: ${_id} not found`, HttpStatus.NOT_FOUND);
		return user;
	}

	async getUserBalance(_id: string) {
		const user = await this.userRepositoryService.findOne({ _id }, { balance: 1, crystals: 1 });
		if (!user) throw new HttpException(`User with this id: ${_id} not found`, HttpStatus.NOT_FOUND);
		return user;
	}

	private async checkNegativeBalance(user: UserDocument, field: string) {
		if (user[field] < 0) {
			user[field] = 0;
			await user.save({ validateBeforeSave: false });
		}
		return user;
	}

}
