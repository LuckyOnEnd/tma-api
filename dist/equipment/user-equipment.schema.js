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
exports.UserEquipmentSchema = exports.UserEquipment = exports.EQUIPMENT_SLOT = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
const mongoose_2 = require("mongoose");
const user_model_1 = require("../models/user.model");
const equipment_schema_1 = require("./equipment.schema");
var EQUIPMENT_SLOT;
(function (EQUIPMENT_SLOT) {
    EQUIPMENT_SLOT["INVENTORY"] = "INVENTORY";
    EQUIPMENT_SLOT["BACKPACK"] = "BACKPACK";
    EQUIPMENT_SLOT["MAIN"] = "MAIN";
})(EQUIPMENT_SLOT || (exports.EQUIPMENT_SLOT = EQUIPMENT_SLOT = {}));
let UserEquipment = class UserEquipment extends mongoose_2.Document {
};
exports.UserEquipment = UserEquipment;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Unique Id' }),
    __metadata("design:type", String)
], UserEquipment.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user' }),
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: user_model_1.User.name, required: true }),
    __metadata("design:type", String)
], UserEquipment.prototype, "user_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated equipment_' }),
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: equipment_schema_1.Equipment.name, required: true }),
    __metadata("design:type", String)
], UserEquipment.prototype, "equipment_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: EQUIPMENT_SLOT.INVENTORY,
        description: 'Where item can be stored in an inventory slot, a backpack slot, or the primary slot for active use.',
    }),
    (0, mongoose_1.Prop)({ type: String, default: EQUIPMENT_SLOT.INVENTORY }),
    __metadata("design:type", String)
], UserEquipment.prototype, "slot", void 0);
exports.UserEquipment = UserEquipment = __decorate([
    (0, mongoose_1.Schema)({ collection: 'user_equipment' })
], UserEquipment);
exports.UserEquipmentSchema = mongoose_1.SchemaFactory.createForClass(UserEquipment);
//# sourceMappingURL=user-equipment.schema.js.map