import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { StatisticsService } from './statistics.service';
import { JwtAuth } from '../commons/decorators/jwt-auth.decorator';

@ApiTags('Statistics')
@Controller('statistics')
export class StatisticsController {
	constructor(private readonly statisticsService: StatisticsService) {}

	@Get('/')
	@ApiOperation({ summary: 'Get current mons statistics' })
	@JwtAuth()
	getClanStatistics() {
		return this.statisticsService.getClanStatistics();
	}
}
