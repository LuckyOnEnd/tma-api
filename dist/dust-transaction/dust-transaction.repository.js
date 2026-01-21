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
exports.DustTransactionRepository = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const dust_transaction_model_1 = require("../models/dust-transaction.model");
const mongoose_2 = require("mongoose");
let DustTransactionRepository = class DustTransactionRepository {
    constructor(dustTransactionRepository) {
        this.dustTransactionRepository = dustTransactionRepository;
    }
    async create(user, dto, type) {
        return await this.dustTransactionRepository.create({
            amount: dto.amount,
            clicks: dto.clicks,
            user_id: user._id,
            type,
        });
    }
    async processDustTransaction(user, dto, type) {
        await this.create(user, dto, type);
        await this.setUserLevel(user, dto.amount);
        return { success: true };
    }
    async setUserLevel(user, amount) {
        const total_earn = (user?.total_earn ?? 0) + amount;
        const level = this.getLevelByDust(total_earn);
        user.total_earn = total_earn;
        user.level = level;
        await user.save();
    }
    getLevelByDust(dust) {
        const levels = [
            { dust: 10000, level: 2 },
            { dust: 100000, level: 3 },
            { dust: 500000, level: 4 },
            { dust: 1000000, level: 5 },
            { dust: 3000000, level: 6 },
            { dust: 6000000, level: 7 },
            { dust: 10000000, level: 8 },
            { dust: 20000000, level: 9 },
            { dust: 50000000, level: 10 },
        ];
        return levels.reduce((currentLevel, level) => (dust >= level.dust ? level.level : currentLevel), 1);
    }
};
exports.DustTransactionRepository = DustTransactionRepository;
exports.DustTransactionRepository = DustTransactionRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(dust_transaction_model_1.DustTransaction.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], DustTransactionRepository);
//# sourceMappingURL=dust-transaction.repository.js.map