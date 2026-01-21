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
exports.UserBalanceService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const user_model_1 = require("../models/user.model");
const mongoose_2 = require("mongoose");
const user_repository_service_1 = require("./user-repository.service");
let UserBalanceService = class UserBalanceService {
    constructor(userRepository, userRepositoryService) {
        this.userRepository = userRepository;
        this.userRepositoryService = userRepositoryService;
    }
    async changeUserBalance(_id, amount, field) {
        const user = await this.updateUserBalance(_id, amount, field);
        await this.checkNegativeBalance(user, field);
        return user;
    }
    async setUserBalance(user, amount) {
        user.balance = Math.max(user.balance + amount, 0);
        return await user.save({ validateBeforeSave: false });
    }
    async updateUserBalance(_id, amount, field) {
        const user = await this.userRepository
            .findByIdAndUpdate(_id, { $inc: { [field]: amount } }, { new: true, select: { _id: 1, balance: 1 } })
            .exec();
        if (!user)
            throw new common_1.HttpException(`User with this id: ${_id} not found`, common_1.HttpStatus.NOT_FOUND);
        return user;
    }
    async getUserBalance(_id) {
        const user = await this.userRepositoryService.findOne({ _id }, { balance: 1, crystals: 1 });
        if (!user)
            throw new common_1.HttpException(`User with this id: ${_id} not found`, common_1.HttpStatus.NOT_FOUND);
        return user;
    }
    async checkNegativeBalance(user, field) {
        if (user[field] < 0) {
            user[field] = 0;
            await user.save({ validateBeforeSave: false });
        }
        return user;
    }
};
exports.UserBalanceService = UserBalanceService;
exports.UserBalanceService = UserBalanceService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_model_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        user_repository_service_1.UserRepositoryService])
], UserBalanceService);
//# sourceMappingURL=user-balance.service.js.map