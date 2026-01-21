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
exports.EquipmentService = void 0;
const common_1 = require("@nestjs/common");
const equipment_repository_1 = require("./equipment.repository");
const equipment_schema_1 = require("./equipment.schema");
const user_model_1 = require("../models/user.model");
const user_equipment_service_1 = require("./user-equipment.service");
const user_balance_service_1 = require("../services/user-balance.service");
const user_service_1 = require("../services/user.service");
const user_equipment_schema_1 = require("./user-equipment.schema");
let EquipmentService = class EquipmentService {
    constructor(equipmentRepository, userEquipmentService, userBalanceService, userService) {
        this.equipmentRepository = equipmentRepository;
        this.userEquipmentService = userEquipmentService;
        this.userBalanceService = userBalanceService;
        this.userService = userService;
    }
    async processBuyEquipment(user_id, _id) {
        const equipment = await this.equipmentRepository.findOne({ _id });
        if (!equipment)
            throw new common_1.HttpException(`No such equipment with id ${_id}`, common_1.HttpStatus.NOT_FOUND);
        const balance_type = await this.validateBuyEquipment(equipment, user_id);
        await this.userBalanceService.changeUserBalance(user_id, -Math.abs(equipment.price), balance_type);
        await this.userEquipmentService.createUserEquipment(user_id, equipment._id);
        return { success: true };
    }
    async getGroupedEquipments() {
        return this.equipmentRepository.getGroupedItems();
    }
    async getEquipmentById(_id) {
        const equipment = await this.equipmentRepository.findOne({ _id });
        if (!equipment)
            throw new common_1.HttpException(`No such equipment by this id: ${_id}`, common_1.HttpStatus.NOT_FOUND);
        return equipment;
    }
    async validateBuyEquipment(equipment, user_id) {
        const userEquipment = await this.userEquipmentService.getUserEquipmentById(user_id, equipment._id);
        if (userEquipment)
            throw new common_1.HttpException('This item has already been purchased', common_1.HttpStatus.BAD_REQUEST);
        const user = await this.userBalanceService.getUserBalance(user_id);
        if (user.level < equipment.level)
            throw new common_1.HttpException(`User level is too low. Level ${equipment.level} is required to equip ${equipment.category}.`, common_1.HttpStatus.BAD_REQUEST);
        const balance_type = user_model_1.BALANCE_RESOURCE.DUST ? 'balance' : 'crystals';
        const balance = user[balance_type];
        if (balance < equipment.price)
            throw new common_1.HttpException('Not enough balance', common_1.HttpStatus.PAYMENT_REQUIRED);
        return balance_type;
    }
    async setUserEquipmentSlot(user_id, _id, data) {
        const userEquipment = await this.userEquipmentService.getUserEquipment(user_id, _id);
        const user = await this.userService.getUserById(user_id);
        const equipment = await this.getEquipmentById(userEquipment.equipment_id);
        if (data.slot === user_equipment_schema_1.EQUIPMENT_SLOT.MAIN) {
            await this.validateSetUserEquipmentSlot(user, equipment);
            await this.userEquipmentService.updateOldUserEquipmentByCategory(user_id, equipment.category, user_equipment_schema_1.EQUIPMENT_SLOT.INVENTORY);
        }
        await this.userEquipmentService.updateEquipmentSlot(_id, data);
        return { success: true };
    }
    async validateSetUserEquipmentSlot(user, equipment) {
        if (equipment.category === equipment_schema_1.EQUIPMENT_CATEGORY.CONSUMABLES)
            throw new common_1.HttpException('This equipment category cannot be placed in the main slot', common_1.HttpStatus.BAD_REQUEST);
        this.validateUserLevel(user, equipment);
    }
    validateUserLevel(user, equipment) {
        const categoryLevelRequirements = {
            [equipment_schema_1.EQUIPMENT_CATEGORY.SWORDS]: 0,
            [equipment_schema_1.EQUIPMENT_CATEGORY.ARMOUR]: 2,
            [equipment_schema_1.EQUIPMENT_CATEGORY.SHIELD]: 3,
            [equipment_schema_1.EQUIPMENT_CATEGORY.AMULET]: 4,
            [equipment_schema_1.EQUIPMENT_CATEGORY.CONSUMABLES]: 0,
        };
        const requiredLevel = categoryLevelRequirements[equipment.category];
        if (user.level < requiredLevel) {
            throw new common_1.HttpException(`User level is too low. Level ${requiredLevel} is required to equip ${equipment.category}.`, common_1.HttpStatus.BAD_REQUEST);
        }
    }
    async seed() {
        const equipment = await this.equipmentRepository.findOne({});
        if (!equipment) {
            const equipments = [
                {
                    boost: 50,
                    boost_type: equipment_schema_1.BOOST_TYPE.EARNINGS,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.SWORDS,
                    level: 4,
                    price: 1250,
                    price_resource: user_model_1.BALANCE_RESOURCE.CRYSTALS,
                    title: 'Celestial Edge',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/SWORDS/Celestial Edge.webp',
                },
                {
                    boost: 10,
                    boost_type: equipment_schema_1.BOOST_TYPE.EARNINGS,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.SWORDS,
                    level: 2,
                    price: 2500,
                    price_resource: user_model_1.BALANCE_RESOURCE.CRYSTALS,
                    title: 'Blazing Sun Blade',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/SWORDS/Blazing Sun Blade.webp',
                },
                {
                    boost: 20,
                    boost_type: equipment_schema_1.BOOST_TYPE.EARNINGS,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.SWORDS,
                    level: 3,
                    price: 2500,
                    price_resource: user_model_1.BALANCE_RESOURCE.DUST,
                    title: 'Frostbringer',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/SWORDS/Frostbringer.webp',
                },
                {
                    boost: 2,
                    boost_type: equipment_schema_1.BOOST_TYPE.EARNINGS,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.SWORDS,
                    level: 1,
                    price: 1250,
                    price_resource: user_model_1.BALANCE_RESOURCE.CRYSTALS,
                    title: 'Wooden Sword',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/SWORDS/Wooden Sword.webp',
                },
                {
                    boost: -10,
                    boost_type: equipment_schema_1.BOOST_TYPE.PROTECTION,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.SHIELD,
                    level: 4,
                    price: 2000,
                    price_resource: user_model_1.BALANCE_RESOURCE.DUST,
                    title: 'Guardian’s Barrier',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/SHIELDS/Guardian’s Barrier.webp',
                },
                {
                    boost: -30,
                    boost_type: equipment_schema_1.BOOST_TYPE.PROTECTION,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.SHIELD,
                    level: 2,
                    price: 2000,
                    price_resource: user_model_1.BALANCE_RESOURCE.DUST,
                    title: 'Sun Buckler',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/SHIELDS/Sun Buckler.webp',
                },
                {
                    boost: -20,
                    boost_type: equipment_schema_1.BOOST_TYPE.PROTECTION,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.SHIELD,
                    level: 3,
                    price: 1750,
                    price_resource: user_model_1.BALANCE_RESOURCE.CRYSTALS,
                    title: 'Aegis of the Shattered Realm',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/SHIELDS/Aegis of the Shattered Realm.webp',
                },
                {
                    boost: -40,
                    boost_type: equipment_schema_1.BOOST_TYPE.PROTECTION,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.SHIELD,
                    level: 2,
                    price: 1750,
                    price_resource: user_model_1.BALANCE_RESOURCE.DUST,
                    title: 'Wooden Shield',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/SHIELDS/Wooden Shield.webp',
                },
                {
                    boost: 0.2,
                    boost_type: equipment_schema_1.BOOST_TYPE.PASSIVE_INCOME,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.AMULET,
                    level: 5,
                    price: 1250,
                    price_resource: user_model_1.BALANCE_RESOURCE.CRYSTALS,
                    title: 'Charm of Gundabad',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/AMULETS/Charm of Gundabad.webp',
                },
                {
                    boost: 0.1,
                    boost_type: equipment_schema_1.BOOST_TYPE.PASSIVE_INCOME,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.AMULET,
                    level: 4,
                    price: 2000,
                    price_resource: user_model_1.BALANCE_RESOURCE.CRYSTALS,
                    title: 'Relic of Forgotten Kings',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/AMULETS/Relic of Forgotten Kings.webp',
                },
                {
                    boost: 0.05,
                    boost_type: equipment_schema_1.BOOST_TYPE.PASSIVE_INCOME,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.AMULET,
                    level: 3,
                    price: 2000,
                    price_resource: user_model_1.BALANCE_RESOURCE.DUST,
                    title: 'Pendant of the Sunfire',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/AMULETS/Pendant of the Sunfire.webp',
                },
                {
                    boost: 0.01,
                    boost_type: equipment_schema_1.BOOST_TYPE.PASSIVE_INCOME,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.AMULET,
                    level: 2,
                    price: 2000,
                    price_resource: user_model_1.BALANCE_RESOURCE.DUST,
                    title: 'Amulet of the Trees',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/AMULETS/Amulet of the Trees.webp',
                },
                {
                    boost: 100,
                    boost_type: equipment_schema_1.BOOST_TYPE.STAMINA,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.ARMOUR,
                    level: 2,
                    price: 500,
                    price_resource: user_model_1.BALANCE_RESOURCE.DUST,
                    title: 'Sun Energy Vest',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/ARMOR/Sun Energy Vest.webp',
                },
                {
                    boost: 200,
                    boost_type: equipment_schema_1.BOOST_TYPE.STAMINA,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.ARMOUR,
                    level: 3,
                    price: 1500,
                    price_resource: user_model_1.BALANCE_RESOURCE.DUST,
                    title: 'Frostweave Battlegear',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/ARMOR/Frostweave Battlegear.webp',
                },
                {
                    boost: 500,
                    boost_type: equipment_schema_1.BOOST_TYPE.STAMINA,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.ARMOUR,
                    level: 4,
                    price: 500,
                    price_resource: user_model_1.BALANCE_RESOURCE.DUST,
                    title: 'Inferno Plate',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/ARMOR/Inferno Plate.webp',
                },
                {
                    boost: 20,
                    boost_type: equipment_schema_1.BOOST_TYPE.STAMINA,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.ARMOUR,
                    level: 2,
                    price: 500,
                    price_resource: user_model_1.BALANCE_RESOURCE.CRYSTALS,
                    title: 'Wooden Armor',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/ARMOR/Wooden Armor.webp',
                },
                {
                    boost: 100,
                    boost_type: equipment_schema_1.BOOST_TYPE.RESTORATION,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.CONSUMABLES,
                    price: 750,
                    price_resource: user_model_1.BALANCE_RESOURCE.DUST,
                    title: 'Elixir of Vitality',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/CONSUMABLES/Elixir of Vitality.webp',
                },
                {
                    boost: 5,
                    boost_type: equipment_schema_1.BOOST_TYPE.TEMPORARY_SHIELD,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.CONSUMABLES,
                    price: 2000,
                    price_resource: user_model_1.BALANCE_RESOURCE.CRYSTALS,
                    title: 'Scroll of Protection',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/CONSUMABLES/Scroll of Protection.webp',
                },
                {
                    boost: 7,
                    boost_type: equipment_schema_1.BOOST_TYPE.HUNGER_RESET,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.CONSUMABLES,
                    price: 1250,
                    price_resource: user_model_1.BALANCE_RESOURCE.CRYSTALS,
                    title: 'Chocolate Coins',
                    image_url: 'https://etena.s3.eu-north-1.amazonaws.com/equipment/CONSUMABLES/Chocolate Coins.webp',
                },
                {
                    boost: 1,
                    boost_type: equipment_schema_1.BOOST_TYPE.HUNGER_RESET,
                    category: equipment_schema_1.EQUIPMENT_CATEGORY.CONSUMABLES,
                    price: 1500,
                    price_resource: user_model_1.BALANCE_RESOURCE.DUST,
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
};
exports.EquipmentService = EquipmentService;
exports.EquipmentService = EquipmentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [equipment_repository_1.EquipmentRepository,
        user_equipment_service_1.UserEquipmentService,
        user_balance_service_1.UserBalanceService,
        user_service_1.UserService])
], EquipmentService);
//# sourceMappingURL=equipment.service.js.map