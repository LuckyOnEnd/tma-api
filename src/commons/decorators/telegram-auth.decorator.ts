import { applyDecorators, UseGuards } from '@nestjs/common';
import { TelegramAuthGuard } from '../guards/telegram-auth.guard';
import { ApiBearerAuth, ApiHeader, ApiUnauthorizedResponse } from '@nestjs/swagger';


export function TelegramAuthDecorator() {
    return applyDecorators(
        UseGuards(TelegramAuthGuard),
        ApiBearerAuth(),
        ApiUnauthorizedResponse({ description: 'Unauthorized' }),
        ApiHeader({
            name: 'X-TG-Init-Data',
            description: 'Required header for all requests',
            required: true,
            example: "query_id=AAopDSYYAZNNXCAOdtkdpajHII1Z&..."
        })
    )
}