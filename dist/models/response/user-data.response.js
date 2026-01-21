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
exports.UserDataResponse = void 0;
const swagger_1 = require("@nestjs/swagger");
const clan_model_1 = require("../clan.model");
const user_energy_response_1 = require("./user-energy.response");
class UserDataResponse {
}
exports.UserDataResponse = UserDataResponse;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Unique Id' }),
    __metadata("design:type", String)
], UserDataResponse.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 410112634, description: 'Telegram user identifier' }),
    __metadata("design:type", Number)
], UserDataResponse.prototype, "telegram_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Adam', description: 'User first name' }),
    __metadata("design:type", String)
], UserDataResponse.prototype, "first_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Adam', description: 'User last name' }),
    __metadata("design:type", String)
], UserDataResponse.prototype, "last_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'etena', description: 'Telegram username' }),
    __metadata("design:type", String)
], UserDataResponse.prototype, "username", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'en', description: 'Telegram app language code' }),
    __metadata("design:type", String)
], UserDataResponse.prototype, "language_code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: clan_model_1.CLAN_VALUE.FIRE, description: 'Clan value' }),
    __metadata("design:type", String)
], UserDataResponse.prototype, "clan_value", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100_000, description: 'User dust balance' }),
    __metadata("design:type", Number)
], UserDataResponse.prototype, "balance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100_000, description: 'User crystals balance' }),
    __metadata("design:type", Number)
], UserDataResponse.prototype, "crystals", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 410112634, description: 'Telegram referrer user id' }),
    __metadata("design:type", Number)
], UserDataResponse.prototype, "referrer_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true, description: 'Indicates whether the user is a Telegram premium user' }),
    __metadata("design:type", Boolean)
], UserDataResponse.prototype, "is_premium", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2022-09-05 10:46:06.123+01', description: 'Date of the registration' }),
    __metadata("design:type", Date)
], UserDataResponse.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User energy', type: user_energy_response_1.UserEnergyResponse }),
    __metadata("design:type", user_energy_response_1.UserEnergyResponse)
], UserDataResponse.prototype, "energy", void 0);
//# sourceMappingURL=user-data.response.js.map