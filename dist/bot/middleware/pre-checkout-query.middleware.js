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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PreCheckoutQuery = void 0;
const nestjs_telegraf_1 = require("nestjs-telegraf");
const telegram_invoice_service_1 = require("../../services/telegram-invoice.service");
let PreCheckoutQuery = class PreCheckoutQuery {
    constructor(telegramInvoiceService) {
        this.telegramInvoiceService = telegramInvoiceService;
    }
    async onPreCheckoutQuery(ctx) {
        const is_ok = await this.telegramInvoiceService.processPreCheckoutTransaction(ctx.update?.pre_checkout_query?.invoice_payload, ctx.telegram.token);
        await ctx.answerPreCheckoutQuery(is_ok);
    }
};
exports.PreCheckoutQuery = PreCheckoutQuery;
__decorate([
    (0, nestjs_telegraf_1.On)('pre_checkout_query'),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PreCheckoutQuery.prototype, "onPreCheckoutQuery", null);
exports.PreCheckoutQuery = PreCheckoutQuery = __decorate([
    (0, nestjs_telegraf_1.Update)(),
    __metadata("design:paramtypes", [telegram_invoice_service_1.TelegramInvoiceService])
], PreCheckoutQuery);
//# sourceMappingURL=pre-checkout-query.middleware.js.map