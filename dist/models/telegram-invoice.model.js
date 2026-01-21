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
exports.TelegramInvoiceSchema = exports.TelegramInvoice = exports.TELEGRAM_INVOICE_STATUS = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
const mongoose_2 = require("mongoose");
const user_model_1 = require("./user.model");
var TELEGRAM_INVOICE_STATUS;
(function (TELEGRAM_INVOICE_STATUS) {
    TELEGRAM_INVOICE_STATUS["PENDING"] = "pending";
    TELEGRAM_INVOICE_STATUS["SUCCESS"] = "success";
})(TELEGRAM_INVOICE_STATUS || (exports.TELEGRAM_INVOICE_STATUS = TELEGRAM_INVOICE_STATUS = {}));
let TelegramInvoice = class TelegramInvoice {
};
exports.TelegramInvoice = TelegramInvoice;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Unique Id' }),
    __metadata("design:type", String)
], TelegramInvoice.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Currency used for the payment', example: 'XTR' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], TelegramInvoice.prototype, "currency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total amount of payment', example: 20 }),
    (0, mongoose_1.Prop)({ type: Number }),
    __metadata("design:type", Number)
], TelegramInvoice.prototype, "total_amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Telegram payment charge id', example: 'TZILmofr-xqZJ7nMrtrZu7cjHmzB' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], TelegramInvoice.prototype, "telegram_payment_charge_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Provider payment charge id', example: '5000328209_11' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], TelegramInvoice.prototype, "provider_payment_charge_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Provider payment status', example: TELEGRAM_INVOICE_STATUS.PENDING, enum: TELEGRAM_INVOICE_STATUS }),
    (0, mongoose_1.Prop)({ type: String, default: TELEGRAM_INVOICE_STATUS.PENDING }),
    __metadata("design:type", String)
], TelegramInvoice.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Date when the payment was created', example: '2024-10-08T12:34:56.789Z' }),
    (0, mongoose_1.Prop)({ default: Date.now }),
    __metadata("design:type", Date)
], TelegramInvoice.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user' }),
    (0, mongoose_1.Prop)({ type: mongoose_2.Schema.Types.ObjectId, ref: user_model_1.User.name }),
    __metadata("design:type", String)
], TelegramInvoice.prototype, "user_id", void 0);
exports.TelegramInvoice = TelegramInvoice = __decorate([
    (0, mongoose_1.Schema)()
], TelegramInvoice);
exports.TelegramInvoiceSchema = mongoose_1.SchemaFactory.createForClass(TelegramInvoice);
exports.TelegramInvoiceSchema.index({ status: 1, createdAt: 1 });
//# sourceMappingURL=telegram-invoice.model.js.map