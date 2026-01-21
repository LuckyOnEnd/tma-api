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
exports.UserEnergyResponse = void 0;
const swagger_1 = require("@nestjs/swagger");
const energy_model_1 = require("../energy.model");
class UserEnergyResponse {
}
exports.UserEnergyResponse = UserEnergyResponse;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100, description: 'User current energy', default: energy_model_1.MAX_ENERGY_AMOUNT }),
    __metadata("design:type", Number)
], UserEnergyResponse.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2022-09-05 10:46:06.123+01', description: 'User last transaction date' }),
    __metadata("design:type", String)
], UserEnergyResponse.prototype, "last_transaction_date", void 0);
//# sourceMappingURL=user-energy.response.js.map