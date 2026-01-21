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
exports.SlotRequest = void 0;
const swagger_1 = require("@nestjs/swagger");
const user_equipment_schema_1 = require("../../equipment/user-equipment.schema");
const class_validator_1 = require("class-validator");
const is_enums_contained_decorator_1 = require("../../commons/decorators/is-enums-contained.decorator");
class SlotRequest {
}
exports.SlotRequest = SlotRequest;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: user_equipment_schema_1.EQUIPMENT_SLOT.INVENTORY,
        description: 'Where item can be stored in an inventory slot, a backpack slot, or the primary slot for active use.',
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Field cannot be empty' }),
    (0, is_enums_contained_decorator_1.IsEnumsContained)(Object.values(user_equipment_schema_1.EQUIPMENT_SLOT), { message: 'This enum value is not in EQUIPMENT_SLOT' }),
    __metadata("design:type", String)
], SlotRequest.prototype, "slot", void 0);
//# sourceMappingURL=slot.request.js.map