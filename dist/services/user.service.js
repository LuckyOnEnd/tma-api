"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const user_model_1 = require("../models/user.model");
const mongoose_2 = require("mongoose");
const clan_service_1 = require("./clan.service");
const energy_service_1 = require("./energy.service");
const user_balance_service_1 = require("./user-balance.service");
const faker_1 = require("@faker-js/faker");
const dust_transaction_repository_1 = require("../dust-transaction/dust-transaction.repository");
const dust_transaction_model_1 = require("../models/dust-transaction.model");
let UserService = class UserService {
    constructor(userRepository, clanService, energyServices, userBalanceService, dustTransactionRepository) {
        this.userRepository = userRepository;
        this.clanService = clanService;
        this.energyServices = energyServices;
        this.userBalanceService = userBalanceService;
        this.dustTransactionRepository = dustTransactionRepository;
    }
    async processUserData(userData, startPayload) {
        const user = await this.getUserByTelegramId(userData.id);
        if (user)
            return user;
        const referrerUser = await this.validateReferrerUser(userData.id, Number(startPayload));
        const createdUser = await this.create({ ...userData, referrer_id: referrerUser?.telegram_id });
        await this.setReferralAward(referrerUser, userData);
        return createdUser;
    }
    async addInvites(_id, amount) {
        const userD = await this.getUserByTelegramId(_id);
        const users = Array.from({ length: Number(amount) }, () => ({
            telegram_id: Math.random() * 10000,
            first_name: faker_1.faker.person.firstName(),
            last_name: faker_1.faker.person.firstName(),
            username: faker_1.faker.person.firstName(),
            referrer_id: _id,
            is_premium: Math.random() >= 0.5,
        }));
        for (const user of users) {
            await this.userRepository.create(user);
            await this.userBalanceService.setUserBalance(userD, user?.is_premium ? 25_000 : 5_000);
        }
        return { created: amount };
    }
    async setCurrentUserLevel(_id, amount) {
        const userD = await this.getUserByTelegramId(_id);
        userD.level = amount;
        await userD.save();
        return { success: true };
    }
    async setCurrentUserDust(_id, amount) {
        const userD = await this.getUserByTelegramId(_id);
        userD.balance = amount;
        await userD.save();
        return { success: true };
    }
    async setCurrentUserCrystals(_id, amount) {
        const userD = await this.getUserByTelegramId(_id);
        userD.crystals = amount;
        await userD.save();
        return { success: true };
    }
    async setReferralAward(referrerUser, userData) {
        if (!referrerUser)
            return null;
        const amount = userData?.is_premium ? 25_000 : 5_000;
        await this.userBalanceService.setUserBalance(referrerUser, amount);
        await this.dustTransactionRepository.processDustTransaction(referrerUser, { amount }, dust_transaction_model_1.TRANSACTION_TYPE.INVITE);
    }
    async validateReferrerUser(id, startPayload) {
        if (!startPayload || startPayload === id)
            return null;
        return await this.getUserByTelegramId(startPayload);
    }
    async create(dto) {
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
    async getUserData(_id) {
        const user = await this.userRepository.findOne({ _id }).select('-dustTransactions').lean().exec();
        if (!user)
            throw new common_1.HttpException('User not found', common_1.HttpStatus.NOT_FOUND);
        const { energyAmount, energy } = await this.energyServices.getUserEnergy(_id);
        return { ...user, energy: { amount: energyAmount, last_transaction_date: energy.last_transaction_date } };
    }
    async setUserClan(id, dto) {
        const user = await this.getAndValidateUserByTelegramId(id);
        const clan = await this.validateUserSetClan(dto?.value, user);
        user.clan_value = dto.value;
        user.clan = clan._id;
        await user.save({ validateBeforeSave: false });
        return { success: true };
    }
    async getUserById(_id) {
        const user = await this.userRepository.findOne({ _id }).lean().exec();
        if (!user)
            throw new common_1.HttpException('User not found', common_1.HttpStatus.NOT_FOUND);
        return user;
    }
    async validateUserSetClan(value, user) {
        if (!value)
            throw new common_1.HttpException('Clan is not selected', common_1.HttpStatus.BAD_REQUEST);
        return await this.clanService.findByAttributeWithCache('value', value);
    }
    async getAndValidateUserByTelegramId(id) {
        const user = await this.userRepository.findOne({ telegram_id: id }).exec();
        if (!user)
            throw new common_1.HttpException('User not found', common_1.HttpStatus.NOT_FOUND);
        return user;
    }
    async getUserByTelegramId(id, lean = false) {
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
    async deleteUserTest(_id) {
        await this.userRepository.deleteOne({ _id }).exec();
        return { success: true };
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_model_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        clan_service_1.ClanService,
        energy_service_1.EnergyServices,
        user_balance_service_1.UserBalanceService,
        dust_transaction_repository_1.DustTransactionRepository])
], UserService);
//# sourceMappingURL=user.service.js.map