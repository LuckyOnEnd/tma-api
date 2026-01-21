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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DustTransactionService = void 0;
const common_1 = require("@nestjs/common");
const dust_transaction_model_1 = require("../models/dust-transaction.model");
const energy_model_1 = require("../models/energy.model");
const energy_service_1 = require("../services/energy.service");
const user_balance_service_1 = require("../services/user-balance.service");
const date_helper_service_1 = require("../services/date-helper.service");
const dust_transaction_repository_1 = require("./dust-transaction.repository");
let DustTransactionService = class DustTransactionService {
    constructor(dustTransactionRepository, energyServices, userBalanceService, dateHelperService) {
        this.dustTransactionRepository = dustTransactionRepository;
        this.energyServices = energyServices;
        this.userBalanceService = userBalanceService;
        this.dateHelperService = dateHelperService;
    }
    async addDustTransaction(user_id, dto) {
        this.validateDustTransactionDto(dto);
        const { energy, energyAmount } = await this.energyServices.getUserEnergy(user_id, true);
        const { dustAmount, remainingEnergy } = this.getAndCheckDustTransactionData(energyAmount, dto, energy.last_transaction_date);
        await this.energyServices.updateEnergy(energy, remainingEnergy);
        const user = await this.userBalanceService.changeUserBalance(user_id, dustAmount, 'balance');
        return await this.dustTransactionRepository.processDustTransaction(user, { clicks: dto.clicks, amount: dustAmount }, dust_transaction_model_1.TRANSACTION_TYPE.CLICK);
    }
    validateDustTransactionDto(dto) {
        if (!dto?.amount || !dto?.clicks)
            throw new common_1.HttpException('Missing required fields', common_1.HttpStatus.BAD_REQUEST);
        if (dto.clicks <= 0)
            throw new common_1.HttpException('Clicks must be greater than zero', common_1.HttpStatus.BAD_REQUEST);
        if (dto.amount < energy_model_1.DEDUCTION_AMOUNT * energy_model_1.MAX_ENERGY_AMOUNT)
            throw new common_1.HttpException(`Amount  must be greater than zero ${energy_model_1.DEDUCTION_AMOUNT * energy_model_1.MAX_ENERGY_AMOUNT}`, common_1.HttpStatus.BAD_REQUEST);
        if (dto.amount > energy_model_1.MAX_ENERGY_AMOUNT || dto.clicks > energy_model_1.MAX_ENERGY_AMOUNT)
            throw new common_1.HttpException('Amount and clicks must not exceed 500', common_1.HttpStatus.BAD_REQUEST);
        if (dto.amount > dto.clicks)
            throw new common_1.HttpException('Amount cannot be greater than clicks', common_1.HttpStatus.BAD_REQUEST);
    }
    getAndCheckDustTransactionData(energyAmount, dto, last_transaction_date) {
        const dustAmount = this.getAllowedTransactionDust(energyAmount, dto.amount);
        const remainingEnergy = this.getRemainingEnergy(energyAmount, dto.clicks);
        return {
            dustAmount,
            remainingEnergy: dto.cached
                ? this.getRemainingEnergyFromCachedTransaction(remainingEnergy, last_transaction_date)
                : remainingEnergy,
        };
    }
    getRemainingEnergyFromCachedTransaction(remainingEnergy, last_transaction_date) {
        const timeDiff = this.dateHelperService.getTimeDiffFromNow(last_transaction_date, 'seconds');
        if (timeDiff <= energy_model_1.ENERGY_RECOVER_TIMEOUT)
            return remainingEnergy;
        if (timeDiff >= energy_model_1.MAX_ENERGY_AMOUNT + energy_model_1.ENERGY_RECOVER_TIMEOUT)
            return energy_model_1.MAX_ENERGY_AMOUNT;
        const energy = timeDiff - energy_model_1.ENERGY_RECOVER_TIMEOUT + energy_model_1.INACCURACY_OF_MEASUREMENTS_AMOUNT;
        return energy >= energy_model_1.MAX_ENERGY_AMOUNT ? energy_model_1.MAX_ENERGY_AMOUNT : energy;
    }
    getAllowedTransactionDust(energyAmount, amount) {
        if (amount > energyAmount)
            return energyAmount;
        return amount;
    }
    getRemainingEnergy(energyAmount, clicks) {
        if (clicks > energyAmount)
            return 0;
        return energyAmount - clicks;
    }
};
exports.DustTransactionService = DustTransactionService;
exports.DustTransactionService = DustTransactionService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [dust_transaction_repository_1.DustTransactionRepository,
        energy_service_1.EnergyServices,
        user_balance_service_1.UserBalanceService,
        date_helper_service_1.DateHelperService])
], DustTransactionService);
//# sourceMappingURL=dust-transaction.service.js.map