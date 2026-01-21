"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RabbitDelaySubscribe = RabbitDelaySubscribe;
const common_1 = require("@nestjs/common");
const nestjs_rabbitmq_1 = require("@golevelup/nestjs-rabbitmq");
function RabbitDelaySubscribe(options) {
    const { exchangeType, ...restOptions } = options;
    return (0, common_1.applyDecorators)((0, nestjs_rabbitmq_1.RabbitSubscribe)({
        ...restOptions,
    }));
}
//# sourceMappingURL=rabbit-delay-subscribe.decorator.js.map