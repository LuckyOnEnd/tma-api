import { Body, Controller, Post, Request, UsePipes } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { SuccessResponse } from '../models/response/success.response';
import { JwtAuth } from '../commons/decorators/jwt-auth.decorator';
import { CreateDustTransactionDto } from '../models/dto/create/create-dust-transaction.dto';
import { ValidationPipe } from '../commons/pipes/validation.pipe';
import { DustTransactionService } from '../dust-transaction/dust-transaction.service';

@ApiTags('Resources')
@Controller('dust')
// @Controller('resources')
export class ResourcesController {
	constructor(private dustTransactionService: DustTransactionService) {}

	/** TODO add throttle 1 request per 4 second */
	// @Post('/dust')
	@Post('/transaction')
	@ApiOperation({ summary: 'Add dust transaction to user' })
	@ApiResponse({ status: 201, type: SuccessResponse })
	@UsePipes(ValidationPipe)
	@JwtAuth()
	addDustTransaction(@Request() req: any, @Body() dto: CreateDustTransactionDto) {
		return this.dustTransactionService.addDustTransaction(req?.user?._id, dto);
	}
}
