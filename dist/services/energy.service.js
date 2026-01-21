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
exports.EnergyServices = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const energy_model_1 = require("../models/energy.model");
const date_helper_service_1 = require("./date-helper.service");
let EnergyServices = class EnergyServices {
    constructor(energyRepository, dateHelperService) {
        this.energyRepository = energyRepository;
        this.dateHelperService = dateHelperService;
    }
    async create(user_id) {
        return await this.energyRepository.create({ user_id });
    }
    async updateEnergy(energy, amount) {
        energy.amount = amount;
        energy.last_transaction_date = new Date();
        await energy.save({ validateBeforeSave: false });
    }
    async getUserEnergy(user_id, isAdding = false) {
        const energy = await this.getOrCreteEnergyByUserId(user_id);
        const energyAmount = this.getCurrentUserEnergy(energy, isAdding);
        return { energy, energyAmount };
    }
    async getOrCreteEnergyByUserId(user_id) {
        const energy = await this.getEnergyByUserId(user_id);
        if (energy)
            return energy;
        return await this.create(user_id);
    }
    getCurrentUserEnergy(energy, isAdding) {
        if (!energy.last_transaction_date || energy.amount === energy_model_1.MAX_ENERGY_AMOUNT)
            return energy_model_1.MAX_ENERGY_AMOUNT;
        const timeDiff = this.dateHelperService.getTimeDiffFromNow(energy.last_transaction_date, 'seconds');
        if (isAdding && timeDiff < energy_model_1.ENERGY_RECOVER_TIMEOUT && energy.amount === 0)
            throw new common_1.HttpException('Energy has not yet recovered. Please wait until the recovery time is complete.', common_1.HttpStatus.BAD_REQUEST);
        if (timeDiff <= energy_model_1.ENERGY_RECOVER_TIMEOUT)
            return energy.amount;
        if (timeDiff > energy_model_1.ENERGY_RECOVER_TIMEOUT + energy_model_1.MAX_ENERGY_AMOUNT)
            return energy_model_1.MAX_ENERGY_AMOUNT;
        const recoverTime = timeDiff - energy_model_1.ENERGY_RECOVER_TIMEOUT;
        const energyAmount = energy.amount + recoverTime;
        return energyAmount >= energy_model_1.MAX_ENERGY_AMOUNT ? energy_model_1.MAX_ENERGY_AMOUNT : energyAmount;
    }
    async getEnergyByUserId(user_id) {
        return await this.energyRepository.findOne({ user_id }).exec();
    }
};
exports.EnergyServices = EnergyServices;
exports.EnergyServices = EnergyServices = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(energy_model_1.Energy.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        date_helper_service_1.DateHelperService])
], EnergyServices);
//# sourceMappingURL=energy.service.js.map