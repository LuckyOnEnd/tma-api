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
exports.CreateDustTransactionDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateDustTransactionDto {
}
exports.CreateDustTransactionDto = CreateDustTransactionDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100, description: 'Number of earned dust', maximum: 500 }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Field cannot be empty' }),
    (0, class_validator_1.IsInt)({ message: 'The value must be an integer' }),
    __metadata("design:type", Number)
], CreateDustTransactionDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100, description: 'Number of clicks', minimum: 0, maximum: 500 }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Field cannot be empty' }),
    (0, class_validator_1.IsInt)({ message: 'The value must be an integer' }),
    __metadata("design:type", Number)
], CreateDustTransactionDto.prototype, "clicks", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true, description: 'Is items from cache' }),
    (0, class_validator_1.IsBoolean)({ message: 'the value must be a boolean' }),
    __metadata("design:type", Boolean)
], CreateDustTransactionDto.prototype, "cached", void 0);
//# sourceMappingURL=create-dust-transaction.dto.js.map