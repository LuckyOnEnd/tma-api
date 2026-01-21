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
exports.UserWalletSchema = exports.UserWallet = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
const mongoose_2 = require("mongoose");
const user_model_1 = require("./user.model");
let UserWallet = class UserWallet {
};
exports.UserWallet = UserWallet;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Unique Id' }),
    __metadata("design:type", String)
], UserWallet.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '0QDtAo4ggODII8jY_3X3F8qwI0UAFBWAAMih4Yo5mOSjI9f0', description: 'Wallet address' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], UserWallet.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user' }),
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: user_model_1.User.name, required: true }),
    __metadata("design:type", String)
], UserWallet.prototype, "user_id", void 0);
exports.UserWallet = UserWallet = __decorate([
    (0, mongoose_1.Schema)()
], UserWallet);
exports.UserWalletSchema = mongoose_1.SchemaFactory.createForClass(UserWallet);
exports.UserWalletSchema.index({ user_id: 1, address: 1 });
//# sourceMappingURL=user-wallet.model.js.map