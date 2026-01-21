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
exports.TelegramInvoiceService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const telegram_invoice_model_1 = require("../models/telegram-invoice.model");
const crystal_transaction_service_1 = require("./crystal-transaction.service");
const bot_service_1 = require("../bot/bot.service");
const constants_1 = require("../commons/constants/constants");
let TelegramInvoiceService = class TelegramInvoiceService {
    constructor(telegramInvoiceRepository, crystalTransactionService, botService) {
        this.telegramInvoiceRepository = telegramInvoiceRepository;
        this.crystalTransactionService = crystalTransactionService;
        this.botService = botService;
    }
    async createTelegramInvoice(user_id) {
        const invoice = await this.telegramInvoiceRepository.create({
            user_id,
            currency: 'XTR',
            total_amount: constants_1.CRYSTALS_PRICE,
        });
        return await this.botService.createWebAppInvoice(invoice._id);
    }
    async processSuccessPayment(token, invoiceData) {
        this.validateSuccessInvoice(token, invoiceData);
        const invoice = await this.getTelegramInvoiceById(invoiceData.invoice_payload);
        if (invoice.status === telegram_invoice_model_1.TELEGRAM_INVOICE_STATUS.SUCCESS)
            throw new common_1.HttpException('Invoice has already been processed successfully and cannot be modified.', common_1.HttpStatus.BAD_REQUEST);
        await this.updateTelegramInvoice(invoice, invoiceData);
        await this.crystalTransactionService.addUserCrystals(invoice);
        return { success: true };
    }
    async processPreCheckoutTransaction(_id, token) {
        this.validateInvoiceToken(token);
        const invoice = await this.telegramInvoiceRepository.findById(_id, { _id: 1, status: 1 }).lean().exec();
        return !!invoice && invoice.status === telegram_invoice_model_1.TELEGRAM_INVOICE_STATUS.PENDING;
    }
    async updateTelegramInvoice(invoice, invoiceData) {
        invoice.telegram_payment_charge_id = invoiceData.telegram_payment_charge_id;
        invoice.provider_payment_charge_id = invoiceData.provider_payment_charge_id;
        invoice.status = telegram_invoice_model_1.TELEGRAM_INVOICE_STATUS.SUCCESS;
        await invoice.save({ validateBeforeSave: false });
    }
    async getTelegramInvoiceById(_id) {
        const invoice = await this.telegramInvoiceRepository
            .findById(_id, { user_id: 1, status: 1, total_amount: 1 })
            .exec();
        if (!invoice)
            throw new common_1.HttpException(`Invoice with this id: ${_id} not found`, common_1.HttpStatus.NOT_FOUND);
        return invoice;
    }
    validateSuccessInvoice(token, invoice) {
        this.validateInvoiceToken(token);
        if (!invoice.invoice_payload)
            throw new common_1.HttpException('Missing invoice request', common_1.HttpStatus.BAD_REQUEST);
        if (!invoice.telegram_payment_charge_id || !invoice.provider_payment_charge_id)
            throw new common_1.HttpException('telegram_payment_charge_id or provider_payment_charge_id is missing', common_1.HttpStatus.BAD_REQUEST);
        if (invoice.currency !== 'XTR')
            throw new common_1.HttpException('Wrong invoice currency', common_1.HttpStatus.BAD_REQUEST);
        if (invoice.total_amount !== constants_1.CRYSTALS_PRICE)
            throw new common_1.HttpException('Wrong invoice amount', common_1.HttpStatus.BAD_REQUEST);
    }
    validateInvoiceToken(token) {
        if (!token || token !== process.env.BOT_TOKEN)
            throw new common_1.HttpException('Wrong token data', common_1.HttpStatus.BAD_REQUEST);
    }
};
exports.TelegramInvoiceService = TelegramInvoiceService;
exports.TelegramInvoiceService = TelegramInvoiceService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(telegram_invoice_model_1.TelegramInvoice.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        crystal_transaction_service_1.CrystalTransactionService,
        bot_service_1.BotService])
], TelegramInvoiceService);
//# sourceMappingURL=telegram-invoice.service.js.map