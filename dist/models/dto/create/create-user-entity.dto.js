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
exports.CreateUserEntityDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class CreateUserEntityDto {
}
exports.CreateUserEntityDto = CreateUserEntityDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '410112634', description: 'Telegram id' }),
    __metadata("design:type", String)
], CreateUserEntityDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Adam', description: 'User first name' }),
    __metadata("design:type", String)
], CreateUserEntityDto.prototype, "first_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Adam', description: 'User last name' }),
    __metadata("design:type", String)
], CreateUserEntityDto.prototype, "last_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'etena', description: 'Telegram username' }),
    __metadata("design:type", String)
], CreateUserEntityDto.prototype, "username", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'en', description: 'Telegram device language' }),
    __metadata("design:type", String)
], CreateUserEntityDto.prototype, "language_code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '410112634', description: 'Telegram referrer user id' }),
    __metadata("design:type", String)
], CreateUserEntityDto.prototype, "referrer_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true, description: 'Is telegram premium user' }),
    __metadata("design:type", String)
], CreateUserEntityDto.prototype, "is_premium", void 0);
//# sourceMappingURL=create-user-entity.dto.js.map