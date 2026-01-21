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
exports.EquipmentSchema = exports.Equipment = exports.BOOST_TYPE = exports.EQUIPMENT_CATEGORY = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const swagger_1 = require("@nestjs/swagger");
const user_model_1 = require("../models/user.model");
var EQUIPMENT_CATEGORY;
(function (EQUIPMENT_CATEGORY) {
    EQUIPMENT_CATEGORY["SWORDS"] = "SWORDS";
    EQUIPMENT_CATEGORY["SHIELD"] = "SHIELD";
    EQUIPMENT_CATEGORY["ARMOUR"] = "ARMOUR";
    EQUIPMENT_CATEGORY["AMULET"] = "AMULET";
    EQUIPMENT_CATEGORY["CONSUMABLES"] = "CONSUMABLES";
})(EQUIPMENT_CATEGORY || (exports.EQUIPMENT_CATEGORY = EQUIPMENT_CATEGORY = {}));
var BOOST_TYPE;
(function (BOOST_TYPE) {
    BOOST_TYPE["EARNINGS"] = "EARNINGS";
    BOOST_TYPE["PROTECTION"] = "PROTECTION";
    BOOST_TYPE["PASSIVE_INCOME"] = "PASSIVE_INCOME";
    BOOST_TYPE["STAMINA"] = "STAMINA";
    BOOST_TYPE["RESTORATION"] = "RESTORATION";
    BOOST_TYPE["TEMPORARY_SHIELD"] = "TEMPORARY_SHIELD";
    BOOST_TYPE["HUNGER_RESET"] = "HUNGER_RESET";
})(BOOST_TYPE || (exports.BOOST_TYPE = BOOST_TYPE = {}));
let Equipment = class Equipment extends mongoose_2.Document {
};
exports.Equipment = Equipment;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Unique Id' }),
    __metadata("design:type", String)
], Equipment.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: EQUIPMENT_CATEGORY.SWORDS, description: 'Equipment category' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], Equipment.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Wooden sword', description: 'Equipment title' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], Equipment.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Green Zone +2', description: 'Attribute or effect of the equipment' }),
    (0, mongoose_1.Prop)({ type: String, nullable: true }),
    __metadata("design:type", String)
], Equipment.prototype, "attribute", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1000, description: 'Price of the item in in-game currency' }),
    (0, mongoose_1.Prop)({ type: Number }),
    __metadata("design:type", Number)
], Equipment.prototype, "price", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2, description: 'Equipment level' }),
    (0, mongoose_1.Prop)({ type: Number }),
    __metadata("design:type", Number)
], Equipment.prototype, "level", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 5, description: 'Equipment boost' }),
    (0, mongoose_1.Prop)({ type: Number }),
    __metadata("design:type", Number)
], Equipment.prototype, "boost", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: BOOST_TYPE.EARNINGS, description: 'Equipment boost type (+10 ETENA Dust/s (green zone))' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], Equipment.prototype, "boost_type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: user_model_1.BALANCE_RESOURCE.DUST, description: 'Type of resource used to purchase the equipment' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], Equipment.prototype, "price_resource", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'https://etena.io/image.png', description: 'Equipment image url' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], Equipment.prototype, "image_url", void 0);
exports.Equipment = Equipment = __decorate([
    (0, mongoose_1.Schema)({ collection: 'equipment', versionKey: false })
], Equipment);
exports.EquipmentSchema = mongoose_1.SchemaFactory.createForClass(Equipment);
//# sourceMappingURL=equipment.schema.js.map