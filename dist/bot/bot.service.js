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
var BotService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BotService = void 0;
const common_1 = require("@nestjs/common");
const nestjs_telegraf_1 = require("nestjs-telegraf");
const telegraf_1 = require("telegraf");
const constants_1 = require("../commons/constants/constants");
const amqp_1 = require("../commons/constants/amqp");
const amqp_message_service_1 = require("../rabbitmq/amqp-message.service");
let BotService = BotService_1 = class BotService {
    constructor(bot, amqpMessageService) {
        this.bot = bot;
        this.amqpMessageService = amqpMessageService;
        this.logger = new common_1.Logger(BotService_1.name);
    }
    async createWebAppInvoice(_id) {
        return await this.bot.telegram.createInvoiceLink({
            title: 'Crystals',
            description: 'Ohh crystals...',
            payload: _id,
            provider_token: process.env.BOT_TOKEN,
            currency: 'XTR',
            prices: [{ label: 'Buy crystals', amount: constants_1.CRYSTALS_PRICE }],
        });
    }
    async checkUserSubscription(chanelId, userId) {
        try {
            const member = await this.bot.telegram.getChatMember(chanelId, userId);
            return ['member', 'administrator', 'creator'].includes(member.status);
        }
        catch (err) {
            this.logger.error(`Check user subscription error: ${JSON.stringify(err)}`);
            return false;
        }
    }
    async sendMessage(user, data) {
        await this.bot.telegram
            .sendMessage(user.telegram_id, data.text, data.options)
            .catch((err) => this.handleBotTooManyRequests(err));
    }
    async processSendDelayedMessage(data) {
        await this.bot.telegram
            .sendMessage(data.chat_id, data.text, { reply_markup: data.reply_markup, parse_mode: 'Markdown' })
            .catch((err) => this.handleBotTooManyRequests(err));
    }
    async handleBotTooManyRequests(err) {
        const error_code = err.response?.error_code;
        if (error_code === common_1.HttpStatus.TOO_MANY_REQUESTS) {
            const retry_after = err.response?.parameters?.retry_after;
            await this.amqpMessageService.sendDelayedMessage(amqp_1.TELEGRAM_DELAYED_EXCHANGE, amqp_1.TELEGRAM_DELAYED_ROUTING_KEY, JSON.stringify({ ...err?.on?.payload }), (retry_after + 2) * 1000);
            this.logger.warn(err.message);
        }
        else
            this.logger.error(err.message);
    }
};
exports.BotService = BotService;
exports.BotService = BotService = BotService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, nestjs_telegraf_1.InjectBot)()),
    __metadata("design:paramtypes", [telegraf_1.Telegraf,
        amqp_message_service_1.AmqpMessageService])
], BotService);
//# sourceMappingURL=bot.service.js.map