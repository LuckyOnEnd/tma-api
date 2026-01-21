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
exports.StatisticsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const dust_transaction_model_1 = require("../models/dust-transaction.model");
const mongoose_2 = require("mongoose");
const date_helper_service_1 = require("../services/date-helper.service");
let StatisticsService = class StatisticsService {
    constructor(dustTransactionRepository, dateHelperService) {
        this.dustTransactionRepository = dustTransactionRepository;
        this.dateHelperService = dateHelperService;
    }
    async getClanStatistics() {
        const { startDate, endDate } = this.dateHelperService.getCurrentMonthStartAndEndDate();
        return this.dustTransactionRepository.aggregate([
            {
                $match: {
                    createdAt: { $gte: startDate, $lte: endDate },
                },
            },
            {
                $lookup: {
                    from: 'users',
                    localField: 'user_id',
                    foreignField: '_id',
                    as: 'user',
                },
            },
            {
                $unwind: '$user',
            },
            {
                $group: {
                    _id: '$user.clan_value',
                    totalAmount: { $sum: '$amount' },
                    totalClicks: { $sum: '$clicks' },
                    transactionCount: { $count: {} },
                },
            },
            {
                $project: {
                    _id: 0,
                    clan: '$_id',
                    totalAmount: 1,
                },
            },
            {
                $sort: { totalAmount: -1 },
            },
        ]);
    }
};
exports.StatisticsService = StatisticsService;
exports.StatisticsService = StatisticsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(dust_transaction_model_1.DustTransaction.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        date_helper_service_1.DateHelperService])
], StatisticsService);
//# sourceMappingURL=statistics.service.js.map