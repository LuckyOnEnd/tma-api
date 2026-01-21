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
exports.UserSchema = exports.User = exports.BALANCE_RESOURCE = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const clan_model_1 = require("./clan.model");
const swagger_1 = require("@nestjs/swagger");
const energy_model_1 = require("./energy.model");
const dust_transaction_model_1 = require("./dust-transaction.model");
var BALANCE_RESOURCE;
(function (BALANCE_RESOURCE) {
    BALANCE_RESOURCE["CRYSTALS"] = "CRYSTALS";
    BALANCE_RESOURCE["DUST"] = "DUST";
})(BALANCE_RESOURCE || (exports.BALANCE_RESOURCE = BALANCE_RESOURCE = {}));
let User = class User {
};
exports.User = User;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Unique Id' }),
    __metadata("design:type", String)
], User.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 410112634, description: 'Telegram user identifier' }),
    (0, mongoose_1.Prop)({ required: true, unique: true, type: Number }),
    __metadata("design:type", Number)
], User.prototype, "telegram_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Adam', description: 'User first name' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], User.prototype, "first_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Adam', description: 'User last name' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], User.prototype, "last_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'etena', description: 'Telegram username' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], User.prototype, "username", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'en', description: 'Telegram app language code' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], User.prototype, "language_code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: clan_model_1.CLAN_VALUE.FIRE, description: 'Clan value' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], User.prototype, "clan_value", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100_000, description: 'User dust balance' }),
    (0, mongoose_1.Prop)({ default: 0, type: Number }),
    __metadata("design:type", Number)
], User.prototype, "balance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100_000, description: 'User crystals balance' }),
    (0, mongoose_1.Prop)({ default: 0, type: Number }),
    __metadata("design:type", Number)
], User.prototype, "crystals", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 410112634, description: 'Telegram referrer user id' }),
    (0, mongoose_1.Prop)({ type: Number }),
    __metadata("design:type", Number)
], User.prototype, "referrer_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true, description: 'Indicates whether the user is a Telegram premium user' }),
    (0, mongoose_1.Prop)({ type: Boolean }),
    __metadata("design:type", Boolean)
], User.prototype, "is_premium", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2022-09-05 10:46:06.123+01', description: 'Date of the registration' }),
    (0, mongoose_1.Prop)({ default: Date.now }),
    __metadata("design:type", Date)
], User.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100_000, description: 'User total earn dust amount' }),
    (0, mongoose_1.Prop)({ default: 0, type: Number }),
    __metadata("design:type", Number)
], User.prototype, "total_earn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 3, description: 'User level' }),
    (0, mongoose_1.Prop)({ type: Number, default: 1 }),
    __metadata("design:type", Number)
], User.prototype, "level", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Schema.Types.ObjectId, ref: clan_model_1.Clan.name }),
    __metadata("design:type", String)
], User.prototype, "clan", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Schema.Types.ObjectId, ref: energy_model_1.Energy.name }),
    __metadata("design:type", String)
], User.prototype, "energy", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [{ type: mongoose_2.Schema.Types.ObjectId, ref: dust_transaction_model_1.DustTransaction.name }] }),
    __metadata("design:type", Array)
], User.prototype, "dustTransactions", void 0);
exports.User = User = __decorate([
    (0, mongoose_1.Schema)()
], User);
exports.UserSchema = mongoose_1.SchemaFactory.createForClass(User);
exports.UserSchema.index({ referrer_id: 1, createdAt: -1 }, { sparse: true });
//# sourceMappingURL=user.model.js.map