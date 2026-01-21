import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Energy, ENERGY_RECOVER_TIMEOUT, EnergyDocument, MAX_ENERGY_AMOUNT } from '../models/energy.model';
import { DateHelperService } from './date-helper.service';

@Injectable()
export class EnergyServices {

    constructor(
        @InjectModel(Energy.name) private energyRepository: Model<EnergyDocument>,
        private dateHelperService: DateHelperService
    ) {}

    private async create(user_id: string) {
        return await this.energyRepository.create({user_id})
    }

    async updateEnergy(energy: EnergyDocument, amount: number) {
        energy.amount = amount;
        energy.last_transaction_date = new Date();
        await energy.save({ validateBeforeSave: false });
    }

    async getUserEnergy(user_id: string, isAdding: boolean = false) {
        const energy = await this.getOrCreteEnergyByUserId(user_id)
        const energyAmount = this.getCurrentUserEnergy(energy, isAdding)
        return { energy, energyAmount }
    }

    private async getOrCreteEnergyByUserId(user_id: string) {
        const energy = await this.getEnergyByUserId(user_id)
        if(energy) return energy;
        return await this.create(user_id)
    }

    private getCurrentUserEnergy(energy: Energy, isAdding: boolean) {
        if(!energy.last_transaction_date || energy.amount === MAX_ENERGY_AMOUNT) return MAX_ENERGY_AMOUNT;

        const timeDiff = this.dateHelperService.getTimeDiffFromNow(energy.last_transaction_date, 'seconds')

        if(isAdding && timeDiff < ENERGY_RECOVER_TIMEOUT && energy.amount === 0)
            throw new HttpException('Energy has not yet recovered. Please wait until the recovery time is complete.', HttpStatus.BAD_REQUEST)
        if(timeDiff <= ENERGY_RECOVER_TIMEOUT) return energy.amount;
        if(timeDiff > ENERGY_RECOVER_TIMEOUT + MAX_ENERGY_AMOUNT) return MAX_ENERGY_AMOUNT;

        const recoverTime = timeDiff - ENERGY_RECOVER_TIMEOUT;
        const energyAmount = energy.amount + recoverTime;
        return energyAmount >= MAX_ENERGY_AMOUNT ? MAX_ENERGY_AMOUNT : energyAmount;
    }

    // 10 минут (600 секунд) назад 500 энергии кешед 300 -> 500 - 300 + 570 = 500
    // 20 секунд назад 500 энергии кешед 300 -  200
    // 35 секунд назад 500 энергии кешед 500 - 5
    // 20 секунд назад 300 энергии кешед 400 - 0

    private async getEnergyByUserId(user_id: string) {
        return await this.energyRepository.findOne({ user_id }).exec();
    }

}