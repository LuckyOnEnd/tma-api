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
var SubscribeService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscribeService = void 0;
const common_1 = require("@nestjs/common");
const rabbit_delay_subscribe_decorator_1 = require("../commons/decorators/rabbit-delay-subscribe.decorator");
const amqp_1 = require("../commons/constants/amqp");
const bot_service_1 = require("../bot/bot.service");
let SubscribeService = SubscribeService_1 = class SubscribeService {
    constructor(botService) {
        this.botService = botService;
        this.logger = new common_1.Logger(SubscribeService_1.name);
    }
    async handleMessage(msg) {
        try {
            const data = JSON.parse(msg);
            await this.botService.processSendDelayedMessage(data);
        }
        catch (error) {
            this.logger.error(`HANDLE MESSAGE error Code: ${error?.statusCode} | Message: ${error?.message}`, error.stack);
        }
    }
};
exports.SubscribeService = SubscribeService;
__decorate([
    (0, rabbit_delay_subscribe_decorator_1.RabbitDelaySubscribe)({
        exchange: amqp_1.TELEGRAM_DELAYED_EXCHANGE,
        routingKey: amqp_1.TELEGRAM_DELAYED_ROUTING_KEY,
        queue: 'delayed_queue',
        exchangeType: 'x-delayed-message',
        queueOptions: {
            arguments: {
                'x-delayed-type': 'direct',
            },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SubscribeService.prototype, "handleMessage", null);
exports.SubscribeService = SubscribeService = SubscribeService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [bot_service_1.BotService])
], SubscribeService);
//# sourceMappingURL=amqp-subscribe.service.js.map