import { Controller, Get, Query, Request, UsePipes } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { QueryPaginationRequest } from '../models/request/query-pagination.request';
import { FilterUserInvitesResponse } from '../models/response/filter-user-invites.response';
import { JwtAuth } from '../commons/decorators/jwt-auth.decorator';
import { InviteService } from '../services/invite.service';

@ApiTags('Invite')
@Controller('invite')
export class InviteController {
	constructor(private inviteService: InviteService) {}

	@Get('/')
	@ApiOperation({ summary: 'Filter user invites' })
	@ApiResponse({ status: 200, type: FilterUserInvitesResponse })
	@JwtAuth()
	filterUserInvites(@Request() req: any, @Query() query: QueryPaginationRequest) {
		return this.inviteService.filterUserInvites(req?.user?.telegram_id, query);
	}
}
