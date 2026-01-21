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
exports.CreateCrystalTransactionDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const crystal_transaction_model_1 = require("../../crystal-transaction.model");
class CreateCrystalTransactionDto {
}
exports.CreateCrystalTransactionDto = CreateCrystalTransactionDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100, description: 'Number of purchased crystals' }),
    __metadata("design:type", Number)
], CreateCrystalTransactionDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: crystal_transaction_model_1.CRYSTAL_TRANSACTION_TYPE.STARTS, description: 'Crystal transaction type' }),
    __metadata("design:type", String)
], CreateCrystalTransactionDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated telegram invoice' }),
    __metadata("design:type", String)
], CreateCrystalTransactionDto.prototype, "telegram_invoice_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user' }),
    __metadata("design:type", String)
], CreateCrystalTransactionDto.prototype, "user_id", void 0);
//# sourceMappingURL=create-crystal-transaction.dto.js.map