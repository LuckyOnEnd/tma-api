import { Controller, Get, Param, Patch, Request } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { RewardService } from './reward.service';
import { Reward } from './reward.schema';
import { SuccessResponse } from '../models/response/success.response';
import { ParseObjectIdPipe } from '../commons/pipes/parse-object-id.pipe';
import { JwtAuth } from '../commons/decorators/jwt-auth.decorator';
import { UserReward } from '../models/user-reward.model';

@ApiTags('Reward')
@Controller('reward')
export class RewardController {
	constructor(private rewardService: RewardService) {}

	@Get('/list')
	@ApiOperation({ summary: 'Get all rewards' })
	@ApiResponse({ status: 200, type: [Reward] })
	@JwtAuth()
	getAllRewards() {
		return this.rewardService.findAllWithCache();
	}

	@Get('/')
	@ApiOperation({ summary: 'Get user rewards' })
	@ApiResponse({ status: 200, type: [UserReward] })
	@JwtAuth()
	getUserRewards(@Request() req: any) {
		return this.rewardService.getUserRewards(req?.user?._id);
	}

	@Patch('/:id/open')
	@ApiOperation({ summary: 'Set reward link open' })
	@ApiResponse({ status: 200, type: UserReward })
	@JwtAuth()
	setOpenRewardLink(@Request() req: any, @Param('id', ParseObjectIdPipe) id: string) {
		return this.rewardService.setOpenRewardLink(req?.user?._id, id);
	}

	@Patch('/:id/check')
	@ApiOperation({ summary: 'Check is reward competition complete ( only for MANUAL rewards )' })
	@ApiResponse({ status: 200, type: SuccessResponse })
	@JwtAuth()
	checkRewardCompetition(@Request() req: any, @Param('id', ParseObjectIdPipe) id: string) {
		return this.rewardService.checkRewardCompetition(req?.user?._id, req?.user?.telegram_id, id);
	}
}
