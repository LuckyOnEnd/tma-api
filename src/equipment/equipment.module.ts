import { Module } from '@nestjs/common';
import { EquipmentService } from './equipment.service';
import { EquipmentController } from './equipment.controller';
import { EquipmentRepository } from './equipment.repository';
import { MongooseModule } from '@nestjs/mongoose';
import { Equipment, EquipmentSchema } from './equipment.schema';
import { UserEquipmentService } from './user-equipment.service';
import { UserEquipment, UserEquipmentSchema } from './user-equipment.schema';
import { UserEquipmentRepository } from './user-equipment.repository';
import { UserModule } from '../modules/user.module';

@Module({
	providers: [EquipmentService, EquipmentRepository, UserEquipmentService, UserEquipmentRepository],
	imports: [
		MongooseModule.forFeature([
			{ name: Equipment.name, schema: EquipmentSchema },
			{ name: UserEquipment.name, schema: UserEquipmentSchema },
		]),
		UserModule,
	],
	controllers: [EquipmentController],
	exports: [EquipmentService],
})
export class EquipmentModule {}
