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
exports.SetClanDto = void 0;
const is_enums_contained_decorator_1 = require("../../../commons/decorators/is-enums-contained.decorator");
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const clan_model_1 = require("../../clan.model");
class SetClanDto {
}
exports.SetClanDto = SetClanDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: clan_model_1.CLAN_VALUE.FIRE, enum: clan_model_1.CLAN_VALUE, enumName: 'CLAN_VALUE', description: 'Clan value' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Field cannot be empty' }),
    (0, is_enums_contained_decorator_1.IsEnumsContained)(Object.values(clan_model_1.CLAN_VALUE), { message: 'This enum value is not in CLAN_VALUE' }),
    __metadata("design:type", String)
], SetClanDto.prototype, "value", void 0);
//# sourceMappingURL=set-clan.dto.js.map