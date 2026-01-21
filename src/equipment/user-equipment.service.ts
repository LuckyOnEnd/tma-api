import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UserEquipmentRepository } from './user-equipment.repository';
import { EQUIPMENT_SLOT, UserEquipment } from './user-equipment.schema';
import { SlotRequest } from '../models/request/slot.request';
import { EQUIPMENT_CATEGORY } from './equipment.schema';

@Injectable()
export class UserEquipmentService {
	constructor(private readonly userEquipmentRepository: UserEquipmentRepository) {}

	async getUserEquipments(_id: string): Promise<UserEquipment[]> {
		return this.userEquipmentRepository.find({ user_id: _id });
	}

	async createUserEquipment(user_id: string, equipment_id: string) {
		return this.userEquipmentRepository.create({ user_id, equipment_id });
	}

	async getUserEquipmentById(user_id: string, equipment_id: string) {
		return this.userEquipmentRepository.findOne({ user_id, equipment_id });
	}

	async getUserEquipment(user_id: string, _id: string) {
		const userEquipment = await this.userEquipmentRepository.findOne({ user_id, _id });
		if (!userEquipment) throw new HttpException(`No such equipment with id ${_id}`, HttpStatus.NOT_FOUND);
		return userEquipment;
	}

	async updateEquipmentSlot(_id: string, data: SlotRequest) {
		return await this.userEquipmentRepository.updateOne({ _id }, { $set: { slot: data.slot } });
	}

	async updateOldUserEquipmentByCategory(user_id: string, category: EQUIPMENT_CATEGORY, slot: EQUIPMENT_SLOT) {
		const userEquipments: any = await this.userEquipmentRepository.findWithEquipment(user_id, category);
		const equipmentIds = userEquipments.map((item) => item.equipment_id._id);
		return await this.userEquipmentRepository.updateMany(
			{ equipment_id: { $in: equipmentIds } },
			{ $set: { slot: slot } },
		);
	}
}
