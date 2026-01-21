import { Body, Controller, Get, Param, Patch, Post, Request, UsePipes } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { EquipmentService } from './equipment.service';
import { JwtAuth } from '../commons/decorators/jwt-auth.decorator';
import { ParseObjectIdPipe } from '../commons/pipes/parse-object-id.pipe';
import { ValidationPipe } from '../commons/pipes/validation.pipe';
import { SlotRequest } from '../models/request/slot.request';
import { UserEquipmentService } from './user-equipment.service';

@ApiTags('Equipment')
@Controller('equipment')
export class EquipmentController {
	constructor(
		private readonly equipmentService: EquipmentService,
		private readonly userEquipmentService: UserEquipmentService
	) {}

	@Get('/list')
	@ApiOperation({ summary: 'Get grouped equipments' })
	@JwtAuth()
	getGroupedEquipments() {
		return this.equipmentService.getGroupedEquipments();
	}

	@Post('/:id/buy')
	@ApiOperation({ summary: 'Buy equipment by id' })
	@JwtAuth()
	processBuyEquipment(@Request() req: any, @Param('id', ParseObjectIdPipe) id: string) {
		return this.equipmentService.processBuyEquipment(req?.user?._id, id);
	}

	@Get('/')
	@ApiOperation({ summary: 'Get current user equipments' })
	@JwtAuth()
	getUserEquipments(@Request() req: any) {
		// return this.userEquipmentService.getUserEquipments('67241ac6d0fabae973a0cae7');
		return this.userEquipmentService.getUserEquipments(req?.user?._id);
	}

	@Patch('/:id/slot')
	@ApiOperation({ summary: 'Set user equipment to slot' })
	@UsePipes(ValidationPipe)
	@JwtAuth()
	setUserEquipmentSlot(@Request() req: any, @Param('id', ParseObjectIdPipe) id: string, @Body() data: SlotRequest) {
		// return this.equipmentService.setUserEquipmentSlot('67241ac6d0fabae973a0cae7', id, data);
		return this.equipmentService.setUserEquipmentSlot(req?.user?._id, id, data);
	}
}
