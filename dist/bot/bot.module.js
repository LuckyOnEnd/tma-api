"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BotModule = void 0;
const common_1 = require("@nestjs/common");
const bot_service_1 = require("./bot.service");
const user_module_1 = require("../modules/user.module");
const telegram_invoice_service_1 = require("../services/telegram-invoice.service");
const telegram_invoice_controller_1 = require("../controllers/telegram-invoice.controller");
const mongoose_1 = require("@nestjs/mongoose");
const telegram_invoice_model_1 = require("../models/telegram-invoice.model");
const resources_module_1 = require("../modules/resources.module");
const start_command_1 = require("./commands/start.command");
const pre_checkout_query_middleware_1 = require("./middleware/pre-checkout-query.middleware");
const successful_payment_middleware_1 = require("./middleware/successful-payment.middleware");
const rabbitmq_configure_module_1 = require("../rabbitmq/rabbitmq-configure.module");
let BotModule = class BotModule {
};
exports.BotModule = BotModule;
exports.BotModule = BotModule = __decorate([
    (0, common_1.Module)({
        providers: [bot_service_1.BotService, telegram_invoice_service_1.TelegramInvoiceService, start_command_1.StartCommand, pre_checkout_query_middleware_1.PreCheckoutQuery, successful_payment_middleware_1.SuccessfulPayment],
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: telegram_invoice_model_1.TelegramInvoice.name, schema: telegram_invoice_model_1.TelegramInvoiceSchema }]),
            user_module_1.UserModule,
            resources_module_1.ResourcesModule,
            rabbitmq_configure_module_1.RabbitmqConfigureModule,
        ],
        controllers: [telegram_invoice_controller_1.TelegramInvoiceController],
        exports: [bot_service_1.BotService],
    })
], BotModule);
//# sourceMappingURL=bot.module.js.map