import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model, UpdateQuery } from 'mongoose';
import { UserEquipment, UserEquipmentDocument } from './user-equipment.schema';
import { EQUIPMENT_CATEGORY } from './equipment.schema';

@Injectable()
export class UserEquipmentRepository {
	constructor(@InjectModel(UserEquipment.name) private readonly userEquipmentModel: Model<UserEquipmentDocument>) {}

	async find(query: FilterQuery<UserEquipment>) {
		return this.userEquipmentModel.find(query).lean().exec();
	}

	async findOne(query: FilterQuery<UserEquipment>) {
		return this.userEquipmentModel.findOne(query).lean().exec();
	}

	async create(data: Partial<UserEquipment>) {
		return this.userEquipmentModel.create(data);
	}

	async updateOne(query: FilterQuery<UserEquipment>, update: UpdateQuery<UserEquipment>) {
		return this.userEquipmentModel.updateOne(query, update);
	}

	async updateMany(query: FilterQuery<UserEquipment>, update: UpdateQuery<UserEquipment>) {
		return this.userEquipmentModel.updateMany(query, update);
	}

	async findWithEquipment(user_id: string, category: EQUIPMENT_CATEGORY) {
		return this.userEquipmentModel
			.find({ user_id })
			.populate({
				path: 'equipment_id',
				match: { category },
				select: '_id',
			})
			.lean()
			.exec();
	}
}
