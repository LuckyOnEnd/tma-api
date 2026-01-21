import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DustTransaction, DustTransactionDocument, TRANSACTION_TYPE } from '../models/dust-transaction.model';
import { CreateDustTransactionDto } from '../models/dto/create/create-dust-transaction.dto';
import {
	DEDUCTION_AMOUNT,
	ENERGY_RECOVER_TIMEOUT,
	INACCURACY_OF_MEASUREMENTS_AMOUNT,
	MAX_ENERGY_AMOUNT,
} from '../models/energy.model';
import { EnergyServices } from '../services/energy.service';
import { UserBalanceService } from '../services/user-balance.service';
import { DateHelperService } from '../services/date-helper.service';
import { DustTransactionRepository } from './dust-transaction.repository';

@Injectable()
export class DustTransactionService {
	constructor(
		private dustTransactionRepository: DustTransactionRepository,
		private energyServices: EnergyServices,
		private userBalanceService: UserBalanceService,
		private dateHelperService: DateHelperService,
	) {}

	async addDustTransaction(user_id: string, dto: CreateDustTransactionDto) {
		this.validateDustTransactionDto(dto);
		const { energy, energyAmount } = await this.energyServices.getUserEnergy(user_id, true);
		const { dustAmount, remainingEnergy } = this.getAndCheckDustTransactionData(
			energyAmount,
			dto,
			energy.last_transaction_date,
		);
		await this.energyServices.updateEnergy(energy, remainingEnergy);
		const user = await this.userBalanceService.changeUserBalance(user_id, dustAmount, 'balance');
		return await this.dustTransactionRepository.processDustTransaction(
			user,
			{ clicks: dto.clicks, amount: dustAmount },
			TRANSACTION_TYPE.CLICK,
		);
	}

	private validateDustTransactionDto(dto: CreateDustTransactionDto) {
		if (!dto?.amount || !dto?.clicks) throw new HttpException('Missing required fields', HttpStatus.BAD_REQUEST);
		if (dto.clicks <= 0) throw new HttpException('Clicks must be greater than zero', HttpStatus.BAD_REQUEST);
		if (dto.amount < DEDUCTION_AMOUNT * MAX_ENERGY_AMOUNT)
			throw new HttpException(
				`Amount  must be greater than zero ${DEDUCTION_AMOUNT * MAX_ENERGY_AMOUNT}`,
				HttpStatus.BAD_REQUEST,
			);
		if (dto.amount > MAX_ENERGY_AMOUNT || dto.clicks > MAX_ENERGY_AMOUNT)
			throw new HttpException('Amount and clicks must not exceed 500', HttpStatus.BAD_REQUEST);
		if (dto.amount > dto.clicks)
			throw new HttpException('Amount cannot be greater than clicks', HttpStatus.BAD_REQUEST);
	}

	private getAndCheckDustTransactionData(
		energyAmount: number,
		dto: CreateDustTransactionDto,
		last_transaction_date: Date,
	) {
		const dustAmount = this.getAllowedTransactionDust(energyAmount, dto.amount);
		const remainingEnergy = this.getRemainingEnergy(energyAmount, dto.clicks);
		return {
			dustAmount,
			remainingEnergy: dto.cached
				? this.getRemainingEnergyFromCachedTransaction(remainingEnergy, last_transaction_date)
				: remainingEnergy,
		};
	}

	private getRemainingEnergyFromCachedTransaction(remainingEnergy: number, last_transaction_date: Date) {
		const timeDiff = this.dateHelperService.getTimeDiffFromNow(last_transaction_date, 'seconds');
		if (timeDiff <= ENERGY_RECOVER_TIMEOUT) return remainingEnergy;
		if (timeDiff >= MAX_ENERGY_AMOUNT + ENERGY_RECOVER_TIMEOUT) return MAX_ENERGY_AMOUNT;
		const energy = timeDiff - ENERGY_RECOVER_TIMEOUT + INACCURACY_OF_MEASUREMENTS_AMOUNT;
		return energy >= MAX_ENERGY_AMOUNT ? MAX_ENERGY_AMOUNT : energy;
	}

	private getAllowedTransactionDust(energyAmount: number, amount: number) {
		if (amount > energyAmount) return energyAmount;
		return amount;
	}

	private getRemainingEnergy(energyAmount: number, clicks: number) {
		if (clicks > energyAmount) return 0;
		return energyAmount - clicks;
	}
}
