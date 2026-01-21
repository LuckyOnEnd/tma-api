"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RabbitmqConfigureModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nestjs_rabbitmq_1 = require("@golevelup/nestjs-rabbitmq");
const amqp_message_service_1 = require("./amqp-message.service");
const bot_module_1 = require("../bot/bot.module");
const amqp_subscribe_service_1 = require("./amqp-subscribe.service");
let RabbitmqConfigureModule = class RabbitmqConfigureModule {
};
exports.RabbitmqConfigureModule = RabbitmqConfigureModule;
exports.RabbitmqConfigureModule = RabbitmqConfigureModule = __decorate([
    (0, common_1.Module)({
        imports: [
            nestjs_rabbitmq_1.RabbitMQModule.forRootAsync(nestjs_rabbitmq_1.RabbitMQModule, {
                imports: [config_1.ConfigModule],
                useFactory: async (configService) => ({
                    exchanges: [
                        {
                            name: 'delayed_exchange',
                            type: 'x-delayed-message',
                            options: {
                                durable: true,
                                arguments: {
                                    'x-delayed-type': 'direct',
                                },
                            },
                        },
                    ],
                    uri: 'amqp://' +
                        configService.get('RMQ_USER') +
                        ':' +
                        configService.get('RMQ_PASS') +
                        '@' +
                        configService.get('RMQ_HOST') +
                        ':' +
                        configService.get('RMQ_PORT'),
                    connectionInitOptions: { wait: false },
                    enableControllerDiscovery: true,
                }),
                inject: [config_1.ConfigService],
            }),
            (0, common_1.forwardRef)(() => bot_module_1.BotModule),
        ],
        providers: [amqp_message_service_1.AmqpMessageService, amqp_subscribe_service_1.SubscribeService],
        exports: [nestjs_rabbitmq_1.RabbitMQModule, amqp_message_service_1.AmqpMessageService],
    })
], RabbitmqConfigureModule);
//# sourceMappingURL=rabbitmq-configure.module.js.map