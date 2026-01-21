import { Body, Controller, Get, Request, Put, UsePipes, Delete, Param, Post } from '@nestjs/common';
import { UserService } from '../services/user.service';
import { ApiExcludeEndpoint, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { SuccessResponse } from '../models/response/success.response';
import { User } from '../models/user.model';
import { SetClanDto } from '../models/dto/set/set-clan.dto';
import { ValidationPipe } from '../commons/pipes/validation.pipe';
import { JwtAuth } from '../commons/decorators/jwt-auth.decorator';
import { UserDataResponse } from '../models/response/user-data.response';

@ApiTags('User')
@Controller('/user')
export class UserController {
	constructor(private userService: UserService) {}

	@Get('/me')
	@ApiOperation({ summary: 'Get current user data' })
	@ApiResponse({ status: 200, type: UserDataResponse })
	@JwtAuth()
	getUserData(@Request() req: any) {
		return this.userService.getUserData(req?.user?._id);
	}

	@Put('/clan')
	@ApiOperation({ summary: 'Set current user clan' })
	@ApiResponse({ status: 200, type: SuccessResponse })
	@UsePipes(ValidationPipe)
	@JwtAuth()
	setUserClan(@Request() req: any, @Body() dto: SetClanDto) {
		return this.userService.setUserClan(req?.user?.telegram_id, dto);
	}

	@Delete('/me')
	@ApiOperation({ summary: 'Delete current user (DEVELOPMENT)' })
	@ApiResponse({ status: 200, type: SuccessResponse })
	@JwtAuth()
	deleteUserTest(@Request() req: any) {
		// const isValidIp = this.validateUserTelegramId(req?.user?.telegram_id);
		// if (isValidIp) return this.userService.deleteUserTest(req?.user?._id);
		return this.userService.deleteUserTest(req?.user?._id);
		// return { success: false };
	}

	@Get('/invites/:number')
	@ApiOperation({ summary: 'Add invites to current user (DEVELOPMENT)' })
	@ApiResponse({ status: 200, type: SuccessResponse })
	@JwtAuth()
	addInvites(@Request() req: any, @Param('number') number: number) {
		return this.userService.addInvites(req?.user?.telegram_id, number);
	}

	@Post('/level/:number')
	@ApiOperation({ summary: 'Set current user level (DEVELOPMENT)' })
	@ApiResponse({ status: 200, type: SuccessResponse })
	@JwtAuth()
	setCurrentUserLevel(@Request() req: any, @Param('number') number: number) {
		return this.userService.setCurrentUserLevel(req?.user?.telegram_id, number);
	}

	@Post('/dust/:number')
	@ApiOperation({ summary: 'Set current user dust amount (DEVELOPMENT)' })
	@ApiResponse({ status: 200, type: SuccessResponse })
	@JwtAuth()
	setCurrentUserDust(@Request() req: any, @Param('number') number: number) {
		return this.userService.setCurrentUserDust(req?.user?.telegram_id, number);
	}

	@Post('/crystal/:number')
	@ApiOperation({ summary: 'Set current user crystal amount (DEVELOPMENT)' })
	@ApiResponse({ status: 200, type: SuccessResponse })
	@JwtAuth()
	setCurrentUserCrystals(@Request() req: any, @Param('number') number: number) {
		return this.userService.setCurrentUserCrystals(req?.user?.telegram_id, number);
	}

	private validateUserTelegramId(id: number) {
		return [405171687].includes(id);
	}
}
