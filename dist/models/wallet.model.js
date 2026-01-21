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
exports.WalletSchema = exports.Wallet = exports.WALLET_CONNECTION_STATUS = exports.PROOF_TTL = exports.PAYLOAD_TTL = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
const mongoose_2 = require("mongoose");
const user_model_1 = require("./user.model");
exports.PAYLOAD_TTL = 600;
exports.PROOF_TTL = 600;
var WALLET_CONNECTION_STATUS;
(function (WALLET_CONNECTION_STATUS) {
    WALLET_CONNECTION_STATUS["PENDING"] = "pending";
    WALLET_CONNECTION_STATUS["SUCCESS"] = "success";
})(WALLET_CONNECTION_STATUS || (exports.WALLET_CONNECTION_STATUS = WALLET_CONNECTION_STATUS = {}));
let Wallet = class Wallet {
};
exports.Wallet = Wallet;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Unique Id' }),
    __metadata("design:type", String)
], Wallet.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '0QDtAo4ggODII8jY_3X3F8qwI0UAFBWAAMih4Yo5mOSjI9f0', description: 'Wallet address' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], Wallet.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'hex_payload', description: 'Proof payload' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], Wallet.prototype, "payload", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: WALLET_CONNECTION_STATUS.SUCCESS, description: 'Wallet connection status' }),
    (0, mongoose_1.Prop)({ type: String, default: WALLET_CONNECTION_STATUS.PENDING }),
    __metadata("design:type", String)
], Wallet.prototype, "connection_status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user' }),
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: user_model_1.User.name, required: true, index: true }),
    __metadata("design:type", String)
], Wallet.prototype, "user_id", void 0);
exports.Wallet = Wallet = __decorate([
    (0, mongoose_1.Schema)()
], Wallet);
exports.WalletSchema = mongoose_1.SchemaFactory.createForClass(Wallet);
//# sourceMappingURL=wallet.model.js.map