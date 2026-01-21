import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model } from 'mongoose';
import { Equipment, EquipmentDocument } from './equipment.schema';

@Injectable()
export class EquipmentRepository {
	constructor(@InjectModel(Equipment.name) private readonly equipmentModel: Model<EquipmentDocument>) {}

	async findOne(query: FilterQuery<Equipment>) {
		return this.equipmentModel.findOne(query).lean().exec();
	}

	async insertMany(data: Partial<EquipmentDocument>[]) {
		return this.equipmentModel.insertMany(data);
	}

	async find(query: FilterQuery<Equipment>) {
		return this.equipmentModel.find(query);
	}

	async getGroupedItems() {
		return this.equipmentModel.aggregate([
			{ $group: { _id: '$category', items: { $push: '$$ROOT' } } },
			{ $project: { category: '$_id', _id: 0, items: 1 } },
		]);
	}
}
