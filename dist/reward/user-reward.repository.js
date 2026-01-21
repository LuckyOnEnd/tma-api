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
exports.UserRewardRepository = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const user_reward_model_1 = require("../models/user-reward.model");
const mongoose_2 = require("mongoose");
let UserRewardRepository = class UserRewardRepository {
    constructor(userRewardModel) {
        this.userRewardModel = userRewardModel;
    }
    async create(dto) {
        return this.userRewardModel.create(dto);
    }
    async find(query) {
        return this.userRewardModel.find(query, { _id: 1, reward_id: 1, finished_date: 1 }).lean().exec();
    }
    async findOne(query) {
        return this.userRewardModel.findOne(query).exec();
    }
};
exports.UserRewardRepository = UserRewardRepository;
exports.UserRewardRepository = UserRewardRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_reward_model_1.UserReward.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], UserRewardRepository);
//# sourceMappingURL=user-reward.repository.js.map