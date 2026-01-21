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
exports.RewardRepository = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const reward_schema_1 = require("./reward.schema");
const mongoose_2 = require("mongoose");
const base_cache_repository_1 = require("../repository/base-cache.repository");
const cache_manager_1 = require("@nestjs/cache-manager");
let RewardRepository = class RewardRepository extends base_cache_repository_1.BaseCacheRepository {
    constructor(rewardModel, cacheManager) {
        super(rewardModel, cacheManager);
        this.rewardModel = rewardModel;
    }
    async findOne(query) {
        return this.rewardModel.findOne(query).lean().exec();
    }
    async insertMany(data) {
        return this.rewardModel.insertMany(data);
    }
};
exports.RewardRepository = RewardRepository;
exports.RewardRepository = RewardRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(reward_schema_1.Reward.name)),
    __param(1, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [mongoose_2.Model, Object])
], RewardRepository);
//# sourceMappingURL=reward.repository.js.map