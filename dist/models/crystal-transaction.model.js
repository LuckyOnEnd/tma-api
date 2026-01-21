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
exports.CrystalTransactionSchema = exports.CrystalTransaction = exports.CRYSTAL_TRANSACTION_TYPE = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
const mongoose_2 = require("mongoose");
const telegram_invoice_model_1 = require("./telegram-invoice.model");
const user_model_1 = require("./user.model");
var CRYSTAL_TRANSACTION_TYPE;
(function (CRYSTAL_TRANSACTION_TYPE) {
    CRYSTAL_TRANSACTION_TYPE["STARTS"] = "STARTS";
    CRYSTAL_TRANSACTION_TYPE["CRYPTO"] = "CRYPTO";
})(CRYSTAL_TRANSACTION_TYPE || (exports.CRYSTAL_TRANSACTION_TYPE = CRYSTAL_TRANSACTION_TYPE = {}));
let CrystalTransaction = class CrystalTransaction {
};
exports.CrystalTransaction = CrystalTransaction;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Unique Id' }),
    __metadata("design:type", String)
], CrystalTransaction.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100, description: 'Number of purchased crystals' }),
    (0, mongoose_1.Prop)({ type: Number }),
    __metadata("design:type", Number)
], CrystalTransaction.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: CRYSTAL_TRANSACTION_TYPE.STARTS, description: 'Crystal transaction type' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], CrystalTransaction.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated telegram invoice' }),
    (0, mongoose_1.Prop)({ type: mongoose_2.Schema.Types.ObjectId, ref: telegram_invoice_model_1.TelegramInvoice.name }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], CrystalTransaction.prototype, "telegram_invoice_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user' }),
    (0, mongoose_1.Prop)({ type: mongoose_2.Schema.Types.ObjectId, ref: user_model_1.User.name }),
    __metadata("design:type", String)
], CrystalTransaction.prototype, "user_id", void 0);
exports.CrystalTransaction = CrystalTransaction = __decorate([
    (0, mongoose_1.Schema)()
], CrystalTransaction);
exports.CrystalTransactionSchema = mongoose_1.SchemaFactory.createForClass(CrystalTransaction);
//# sourceMappingURL=crystal-transaction.model.js.map