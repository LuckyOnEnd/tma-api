import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from '../models/user.model';
import { Model } from 'mongoose';
import { CreateUserEntityDto } from '../models/dto/create/create-user-entity.dto';
import { SetClanDto } from '../models/dto/set/set-clan.dto';
import { ClanService } from './clan.service';
import { EnergyServices } from './energy.service';
import { UserBalanceService } from './user-balance.service';
import { faker } from '@faker-js/faker';
import { DustTransactionRepository } from '../dust-transaction/dust-transaction.repository';
import { TRANSACTION_TYPE } from '../models/dust-transaction.model';

@Injectable()
export class UserService {
	constructor(
		@InjectModel(User.name) private userRepository: Model<UserDocument>,
		private clanService: ClanService,
		private energyServices: EnergyServices,
		private userBalanceService: UserBalanceService,
		private readonly dustTransactionRepository: DustTransactionRepository,
	) {}

	async processUserData(userData, startPayload?: string) {
		const user = await this.getUserByTelegramId(userData.id);
		if (user) return user;
		const referrerUser = await this.validateReferrerUser(userData.id, Number(startPayload));
		const createdUser = await this.create({ ...userData, referrer_id: referrerUser?.telegram_id });
		await this.setReferralAward(referrerUser, userData);
		return createdUser;
	}

	async addInvites(_id: number, amount: number) {
		const userD = await this.getUserByTelegramId(_id);
		const users = Array.from({ length: Number(amount) }, () => ({
			telegram_id: Math.random() * 10000,
			first_name: faker.person.firstName(),
			last_name: faker.person.firstName(),
			username: faker.person.firstName(),
			referrer_id: _id,
			is_premium: Math.random() >= 0.5,
		}));
		for (const user of users) {
			await this.userRepository.create(user);
			await this.userBalanceService.setUserBalance(userD, user?.is_premium ? 25_000 : 5_000);
		}
		return { created: amount };
	}

	async setCurrentUserLevel(_id: number, amount: number) {
		const userD = await this.getUserByTelegramId(_id);
		userD.level = amount;
		await userD.save();
		return { success: true };
	}

	async setCurrentUserDust(_id: number, amount: number) {
		const userD = await this.getUserByTelegramId(_id);
		userD.balance = amount;
		await userD.save();
		return { success: true };
	}

	async setCurrentUserCrystals(_id: number, amount: number) {
		const userD = await this.getUserByTelegramId(_id);
		userD.crystals = amount;
		await userD.save();
		return { success: true };
	}

	private async setReferralAward(referrerUser: UserDocument, userData) {
		if (!referrerUser) return null;
		const amount = userData?.is_premium ? 25_000 : 5_000;
		await this.userBalanceService.setUserBalance(referrerUser, amount);
		await this.dustTransactionRepository.processDustTransaction(referrerUser, { amount }, TRANSACTION_TYPE.INVITE);
	}

	private async validateReferrerUser(id: number, startPayload: number) {
		if (!startPayload || startPayload === id) return null;
		return await this.getUserByTelegramId(startPayload);
	}

	private async create(dto: CreateUserEntityDto): Promise<User> {
		return await this.userRepository.create({
			telegram_id: dto.id,
			first_name: dto?.first_name,
			last_name: dto?.last_name,
			language_code: dto?.language_code,
			username: dto?.username,
			referrer_id: dto?.referrer_id,
			is_premium: dto?.is_premium,
		});
	}

	async getUserData(_id: string) {
		const user = await this.userRepository.findOne({ _id }).select('-dustTransactions').lean().exec();
		if (!user) throw new HttpException('User not found', HttpStatus.NOT_FOUND);
		const { energyAmount, energy } = await this.energyServices.getUserEnergy(_id);
		return { ...user, energy: { amount: energyAmount, last_transaction_date: energy.last_transaction_date } };
	}

	async setUserClan(id: string, dto: SetClanDto) {
		const user = await this.getAndValidateUserByTelegramId(id);
		const clan = await this.validateUserSetClan(dto?.value, user);
		user.clan_value = dto.value;
		user.clan = clan._id;
		await user.save({ validateBeforeSave: false });
		return { success: true };
	}

	async getUserById(_id: string) {
		const user = await this.userRepository.findOne({ _id }).lean().exec();
		if (!user) throw new HttpException('User not found', HttpStatus.NOT_FOUND);
		return user;
	}

	private async validateUserSetClan(value: string, user: User) {
		if (!value) throw new HttpException('Clan is not selected', HttpStatus.BAD_REQUEST);
		// if(user.clan_value) throw new HttpException('Clan is selected', HttpStatus.BAD_REQUEST);
		return await this.clanService.findByAttributeWithCache('value', value);
	}

	private async getAndValidateUserByTelegramId(id: string) {
		const user = await this.userRepository.findOne({ telegram_id: id }).exec();
		if (!user) throw new HttpException('User not found', HttpStatus.NOT_FOUND);
		return user;
	}

	private async getUserByTelegramId(id: number, lean: boolean = false) {
		const query = this.userRepository.findOne({ telegram_id: id });
		return lean ? query.lean().exec() : query.exec();
	}

	async deleteUsers() {
		return await this.userRepository.deleteMany().exec();
	}

	async testCreate() {
		return await this.userRepository.create({
			_id: Math.random() + 100 + 'a123',
			name: 'Test',
			language: 'Test description',
		});
	}

	async deleteUserTest(_id: string) {
		await this.userRepository.deleteOne({ _id }).exec();
		return { success: true };
	}
}

/*

    async filterUserInvites(user: TgUser, query: QueryPaginationRequest) {
        const { skip, limitValue } = this.helperService.getPaginationSkipParameter(query?.limit, query?.page)
        const documents=  await this.userRepository
          .find({ referrer_id: user.id }, { _id: 1, username: 1, is_premium: 1 })
          .sort({ createdAt: 1 })
          .skip(skip)
          .limit(limitValue)
          .lean()
          .explain('executionStats');
          .exec()
        const count = await this.userRepository.countDocuments({referrer_id: user.id}).explain('executionStats');.exec()
        return { documents, count }
    }


    const cursor = Model.find({}).cursor();
    for (let doc = await cursor.next(); doc != null; doc = await cursor.next()) {
      console.log(doc);
    }

 */
