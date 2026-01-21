import { HttpException, HttpStatus, Injectable, OnModuleInit } from '@nestjs/common';
import { EquipmentRepository } from './equipment.repository';
import { BOOST_TYPE, Equipment, EQUIPMENT_CATEGORY } from './equipment.schema';
import { BALANCE_RESOURCE, User } from '../models/user.model';
import { SuccessResponse } from '../models/response/success.response';
import { UserEquipmentService } from './user-equipment.service';
import { UserBalanceService } from '../services/user-balance.service';
import { UserService } from '../services/user.service';
import { SlotRequest } from '../models/request/slot.request';
import { EQUIPMENT_SLOT } from './user-equipment.schema';

@Injectable()
export class EquipmentService implements OnModuleInit {
	constructor(
		private readonly equipmentRepository: EquipmentRepository,
		private readonly userEquipmentService: UserEquipmentService,
		private readonly userBalanceService: UserBalanceService,
		private readonly userService: UserService,
	) {}

	async processBuyEquipment(user_id: string, _id: string): Promise<SuccessResponse> {
		const equipment = await this.equipmentRepository.findOne({ _id });
		if (!equipment) throw new HttpException(`No such equipment with id ${_id}`, HttpStatus.NOT_FOUND);
		const balance_type = await this.validateBuyEquipment(equipment, user_id);
		await this.userBalanceService.changeUserBalance(user_id, -Math.abs(equipment.price), balance_type);
		await this.userEquipmentService.createUserEquipment(user_id, equipment._id);
		return { success: true };
	}

	async getGroupedEquipments() {
		return this.equipmentRepository.getGroupedItems();
	}

	async getEquipmentById(_id: string) {
		const equipment = await this.equipmentRepository.findOne({ _id });
		if (!equipment) throw new HttpException(`No such equipment by this id: ${_id}`, HttpStatus.NOT_FOUND);
		return equipment;
	}

	private async validateBuyEquipment(equipment: Equipment, user_id: string) {
		const userEquipment = await this.userEquipmentService.getUserEquipmentById(user_id, equipment._id);
		if (userEquipment) throw new HttpException('This item has already been purchased', HttpStatus.BAD_REQUEST);
		const user = await this.userBalanceService.getUserBalance(user_id);
		if (user.level < equipment.level)
			throw new HttpException(
				`User level is too low. Level ${equipment.level} is required to equip ${equipment.category}.`,
				HttpStatus.BAD_REQUEST,
			);
		const balance_type = BALANCE_RESOURCE.DUST ? 'balance' : 'crystals';
		const balance = user[balance_type];
		if (balance < equipment.price) throw new HttpException('Not enough balance', HttpStatus.PAYMENT_REQUIRED);
		return balance_type;
	}

	async setUserEquipmentSlot(user_id: string, _id: string, data: SlotRequest) {
		const userEquipment = await this.userEquipmentService.getUserEquipment(user_id, _id);
		const user = await this.userService.getUserById(user_id);
		const equipment = await this.getEquipmentById(userEquipment.equipment_id);
		if (data.slot === EQUIPMENT_SLOT.MAIN) {
			await this.validateSetUserEquipmentSlot(user, equipment);
			await this.userEquipmentService.updateOldUserEquipmentByCategory(
				user_id,
				equipment.category,
				EQUIPMENT_SLOT.INVENTORY,
			);
		}
		await this.userEquipmentService.updateEquipmentSlot(_id, data);
		return { success: true };
	}

	private async validateSetUserEquipmentSlot(user: User, equipment: Equipment) {
		if (equipment.category === EQUIPMENT_CATEGORY.CONSUMABLES)
			throw new HttpException(
				'This equipment category cannot be placed in the main slot',
				HttpStatus.BAD_REQUEST,
			);
		this.validateUserLevel(user, equipment);
	}

	private validateUserLevel(user: User, equipment: Equipment) {
		const categoryLevelRequirements: Record<EQUIPMENT_CATEGORY, number> = {
			[EQUIPMENT_CATEGORY.SWORDS]: 0,
			[EQUIPMENT_CATEGORY.ARMOUR]: 2,
			[EQUIPMENT_CATEGORY.SHIELD]: 3,
			[EQUIPMENT_CATEGORY.AMULET]: 4,
			[EQUIPMENT_CATEGORY.CONSUMABLES]: 0,
		};
		const requiredLevel = categoryLevelRequirements[equipment.category];

		if (user.level < requiredLevel) {
			throw new HttpException(
				`User level is too low. Level ${requiredLevel} is required to equip ${equipment.category}.`,
				HttpStatus.BAD_REQUEST,
			);
		}
	}

	private async seed() {
		const equipment = await this.equipmentRepository.findOne({});
		if (!equipment) {
			const equipments = [
				{
					boost: 50,
					boost_type: BOOST_TYPE.EARNINGS,
					category: EQUIPMENT_CATEGORY.SWORDS,
					level: 4,
					price: 1250,
					price_resource: BALANCE_RESOURCE.CRYSTALS,
					title: 'Celestial Edge',
					image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/SWORDS/Celestial Edge.webp',
				},
				{
					boost: 10,
					boost_type: BOOST_TYPE.EARNINGS,
					category: EQUIPMENT_CATEGORY.SWORDS,
					level: 2,
					price: 2500,
					price_resource: BALANCE_RESOURCE.CRYSTALS,
					title: 'Blazing Sun Blade',
					image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/SWORDS/Blazing Sun Blade.webp',
				},
				{
					boost: 20,
					boost_type: BOOST_TYPE.EARNINGS,
					category: EQUIPMENT_CATEGORY.SWORDS,
					level: 3,
					price: 2500,
					price_resource: BALANCE_RESOURCE.DUST,
					title: 'Frostbringer',
					image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/SWORDS/Frostbringer.webp',
				},
				{
					boost: 2,
					boost_type: BOOST_TYPE.EARNINGS,
					category: EQUIPMENT_CATEGORY.SWORDS,
					level: 1,
					price: 1250,
					price_resource: BALANCE_RESOURCE.CRYSTALS,
					title: 'Wooden Sword',
					image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/SWORDS/Wooden Sword.webp',
				},
				{
					boost: -10,
					boost_type: BOOST_TYPE.PROTECTION,
					category: EQUIPMENT_CATEGORY.SHIELD,
					level: 4,
					price: 2000,
					price_resource: BALANCE_RESOURCE.DUST,
					title: 'Guardian’s Barrier',
					image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/SHIELDS/Guardian’s Barrier.webp',
				},
				{
					boost: -30,
					boost_type: BOOST_TYPE.PROTECTION,
					category: EQUIPMENT_CATEGORY.SHIELD,
					level: 2,
					price: 2000,
					price_resource: BALANCE_RESOURCE.DUST,
					title: 'Sun Buckler',
					image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/SHIELDS/Sun Buckler.webp',
				},
				{
					boost: -20,
					boost_type: BOOST_TYPE.PROTECTION,
					category: EQUIPMENT_CATEGORY.SHIELD,
					level: 3,
					price: 1750,
					price_resource: BALANCE_RESOURCE.CRYSTALS,
					title: 'Aegis of the Shattered Realm',
					image_url:
						'https://etena.s3.eu-north-1.amazonaws.com/equipment/SHIELDS/Aegis of the Shattered Realm.webp',
				},
				{
					boost: -40,
					boost_type: BOOST_TYPE.PROTECTION,
					category: EQUIPMENT_CATEGORY.SHIELD,
					level: 2,
					price: 1750,
					price_resource: BALANCE_RESOURCE.DUST,
					title: 'Wooden Shield',
					image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/SHIELDS/Wooden Shield.webp',
				},
				{
					boost: 0.2,
					boost_type: BOOST_TYPE.PASSIVE_INCOME,
					category: EQUIPMENT_CATEGORY.AMULET,
					level: 5,
					price: 1250,
					price_resource: BALANCE_RESOURCE.CRYSTALS,
					title: 'Charm of Gundabad',
					image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/AMULETS/Charm of Gundabad.webp',
				},
				{
					boost: 0.1,
					boost_type: BOOST_TYPE.PASSIVE_INCOME,
					category: EQUIPMENT_CATEGORY.AMULET,
					level: 4,
					price: 2000,
					price_resource: BALANCE_RESOURCE.CRYSTALS,
					title: 'Relic of Forgotten Kings',
					image_url:
						'https://etena.s3.eu-north-1.amazonaws.com/equipment/AMULETS/Relic of Forgotten Kings.webp',
				},
				{
					boost: 0.05,
					boost_type: BOOST_TYPE.PASSIVE_INCOME,
					category: EQUIPMENT_CATEGORY.AMULET,
					level: 3,
					price: 2000,
					price_resource: BALANCE_RESOURCE.DUST,
					title: 'Pendant of the Sunfire',
					image_url:
						'https://etena.s3.eu-north-1.amazonaws.com/equipment/AMULETS/Pendant of the Sunfire.webp',
				},
				{
					boost: 0.01,
					boost_type: BOOST_TYPE.PASSIVE_INCOME,
					category: EQUIPMENT_CATEGORY.AMULET,
					level: 2,
					price: 2000,
					price_resource: BALANCE_RESOURCE.DUST,
					title: 'Amulet of the Trees',
					image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/AMULETS/Amulet of the Trees.webp',
				},
				{
					boost: 100,
					boost_type: BOOST_TYPE.STAMINA,
					category: EQUIPMENT_CATEGORY.ARMOUR,
					level: 2,
					price: 500,
					price_resource: BALANCE_RESOURCE.DUST,
					title: 'Sun Energy Vest',
					image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/ARMOR/Sun Energy Vest.webp',
				},
				{
					boost: 200,
					boost_type: BOOST_TYPE.STAMINA,
					category: EQUIPMENT_CATEGORY.ARMOUR,
					level: 3,
					price: 1500,
					price_resource: BALANCE_RESOURCE.DUST,
					title: 'Frostweave Battlegear',
					image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/ARMOR/Frostweave Battlegear.webp',
				},
				{
					boost: 500,
					boost_type: BOOST_TYPE.STAMINA,
					category: EQUIPMENT_CATEGORY.ARMOUR,
					level: 4,
					price: 500,
					price_resource: BALANCE_RESOURCE.DUST,
					title: 'Inferno Plate',
					image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/ARMOR/Inferno Plate.webp',
				},
				{
					boost: 20,
					boost_type: BOOST_TYPE.STAMINA,
					category: EQUIPMENT_CATEGORY.ARMOUR,
					level: 2,
					price: 500,
					price_resource: BALANCE_RESOURCE.CRYSTALS,
					title: 'Wooden Armor',
					image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/ARMOR/Wooden Armor.webp',
				},
				{
					boost: 100,
					boost_type: BOOST_TYPE.RESTORATION,
					category: EQUIPMENT_CATEGORY.CONSUMABLES,
					price: 750,
					price_resource: BALANCE_RESOURCE.DUST,
					title: 'Elixir of Vitality',
					image_url:
						'https://etena.s3.eu-north-1.amazonaws.com/equipment/CONSUMABLES/Elixir of Vitality.webp',
				},
				{
					boost: 5,
					boost_type: BOOST_TYPE.TEMPORARY_SHIELD,
					category: EQUIPMENT_CATEGORY.CONSUMABLES,
					price: 2000,
					price_resource: BALANCE_RESOURCE.CRYSTALS,
					title: 'Scroll of Protection',
					image_url:
						'https://etena.s3.eu-north-1.amazonaws.com/equipment/CONSUMABLES/Scroll of Protection.webp',
				},
				{
					boost: 7,
					boost_type: BOOST_TYPE.HUNGER_RESET,
					category: EQUIPMENT_CATEGORY.CONSUMABLES,
					price: 1250,
					price_resource: BALANCE_RESOURCE.CRYSTALS,
					title: 'Chocolate Coins',
					image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/CONSUMABLES/Chocolate Coins.webp',
				},
				{
					boost: 1,
					boost_type: BOOST_TYPE.HUNGER_RESET,
					category: EQUIPMENT_CATEGORY.CONSUMABLES,
					price: 1500,
					price_resource: BALANCE_RESOURCE.DUST,
					title: 'Meat',
					image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/CONSUMABLES/Meat.webp',
				},
			];
			await this.equipmentRepository.insertMany(equipments);
		}
	}

	async onModuleInit() {
		await this.seed();
	}
}
