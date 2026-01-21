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
exports.CrystalTransactionService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const crystal_transaction_model_1 = require("../models/crystal-transaction.model");
const user_balance_service_1 = require("./user-balance.service");
let CrystalTransactionService = class CrystalTransactionService {
    constructor(crystalTransactionRepository, userBalanceService) {
        this.crystalTransactionRepository = crystalTransactionRepository;
        this.userBalanceService = userBalanceService;
    }
    async create(dto) {
        return await this.crystalTransactionRepository.create({
            amount: dto.amount,
            type: dto.type,
            user_id: dto.user_id,
            telegram_invoice_id: dto.telegram_invoice_id,
        });
    }
    async addUserCrystals(invoice) {
        const data = this.getCrystalTransactionDto(invoice);
        const crystalTransaction = await this.create(data);
        await this.userBalanceService.changeUserBalance(crystalTransaction.user_id, crystalTransaction.amount, 'crystals');
        return { success: true };
    }
    getCrystalTransactionDto(invoice) {
        return {
            amount: invoice.total_amount,
            type: crystal_transaction_model_1.CRYSTAL_TRANSACTION_TYPE.STARTS,
            user_id: invoice.user_id,
            telegram_invoice_id: invoice._id,
        };
    }
};
exports.CrystalTransactionService = CrystalTransactionService;
exports.CrystalTransactionService = CrystalTransactionService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(crystal_transaction_model_1.CrystalTransaction.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        user_balance_service_1.UserBalanceService])
], CrystalTransactionService);
//# sourceMappingURL=crystal-transaction.service.js.map