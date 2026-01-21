"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelegramAuthDecorator = TelegramAuthDecorator;
const common_1 = require("@nestjs/common");
const telegram_auth_guard_1 = require("../guards/telegram-auth.guard");
const swagger_1 = require("@nestjs/swagger");
function TelegramAuthDecorator() {
    return (0, common_1.applyDecorators)((0, common_1.UseGuards)(telegram_auth_guard_1.TelegramAuthGuard), (0, swagger_1.ApiBearerAuth)(), (0, swagger_1.ApiUnauthorizedResponse)({ description: 'Unauthorized' }), (0, swagger_1.ApiHeader)({
        name: 'X-TG-Init-Data',
        description: 'Required header for all requests',
        required: true,
        example: "query_id=AAopDSYYAZNNXCAOdtkdpajHII1Z&..."
    }));
}
//# sourceMappingURL=telegram-auth.decorator.js.map