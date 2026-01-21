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
exports.TelegramInvoiceController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const telegram_invoice_service_1 = require("../services/telegram-invoice.service");
const success_response_1 = require("../models/response/success.response");
const jwt_auth_decorator_1 = require("../commons/decorators/jwt-auth.decorator");
let TelegramInvoiceController = class TelegramInvoiceController {
    constructor(telegramInvoiceService) {
        this.telegramInvoiceService = telegramInvoiceService;
    }
    createWebAppInvoice(req) {
        return this.telegramInvoiceService.createTelegramInvoice(req?.user?._id);
    }
};
exports.TelegramInvoiceController = TelegramInvoiceController;
__decorate([
    (0, common_1.Post)('/'),
    (0, swagger_1.ApiOperation)({ summary: 'Create telegram web app invoice' }),
    (0, swagger_1.ApiResponse)({ status: 201, type: success_response_1.SuccessResponse }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TelegramInvoiceController.prototype, "createWebAppInvoice", null);
exports.TelegramInvoiceController = TelegramInvoiceController = __decorate([
    (0, swagger_1.ApiTags)('Telegram invoice'),
    (0, common_1.Controller)('telegram-invoice'),
    __metadata("design:paramtypes", [telegram_invoice_service_1.TelegramInvoiceService])
], TelegramInvoiceController);
//# sourceMappingURL=telegram-invoice.controller.js.map