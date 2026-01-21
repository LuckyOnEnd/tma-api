import { Controller, Post, Request } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AuthService } from '../services/auth.service';
import { TokenResponse } from '../models/response/token.response';
import { TelegramAuthDecorator } from '../commons/decorators/telegram-auth.decorator';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {

    constructor(private authService: AuthService) {}

    @Post('/login')
    @ApiOperation({summary: 'Login user with telegram init data'})
    @ApiResponse({ status: 201, type: TokenResponse })
    @TelegramAuthDecorator()
    login(@Request() req: any) {
        return this.authService.login(req?.tgData?.user)
    }
}