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
exports.DustTransactionSchema = exports.DustTransaction = exports.TRANSACTION_TYPE = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
const mongoose_2 = require("mongoose");
var TRANSACTION_TYPE;
(function (TRANSACTION_TYPE) {
    TRANSACTION_TYPE["CLICK"] = "CLICK";
    TRANSACTION_TYPE["REWARD"] = "REWARD";
    TRANSACTION_TYPE["INVITE"] = "INVITE";
})(TRANSACTION_TYPE || (exports.TRANSACTION_TYPE = TRANSACTION_TYPE = {}));
let DustTransaction = class DustTransaction {
};
exports.DustTransaction = DustTransaction;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Unique Id' }),
    __metadata("design:type", String)
], DustTransaction.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100, description: 'Number of earned dust' }),
    (0, mongoose_1.Prop)({ type: Number }),
    __metadata("design:type", Number)
], DustTransaction.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 15, description: 'Number of clicks' }),
    (0, mongoose_1.Prop)({ type: Number }),
    __metadata("design:type", Number)
], DustTransaction.prototype, "clicks", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: TRANSACTION_TYPE.CLICK, description: 'Type of dust transaction' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], DustTransaction.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user' }),
    (0, mongoose_1.Prop)({ type: mongoose_2.Schema.Types.ObjectId, ref: 'User' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], DustTransaction.prototype, "user_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-01-17T00:00:00Z', description: 'Creation timestamp' }),
    (0, mongoose_1.Prop)({ type: Date, default: Date.now }),
    __metadata("design:type", Date)
], DustTransaction.prototype, "createdAt", void 0);
exports.DustTransaction = DustTransaction = __decorate([
    (0, mongoose_1.Schema)()
], DustTransaction);
exports.DustTransactionSchema = mongoose_1.SchemaFactory.createForClass(DustTransaction);
exports.DustTransactionSchema.index({ createdAt: 1 });
//# sourceMappingURL=dust-transaction.model.js.map