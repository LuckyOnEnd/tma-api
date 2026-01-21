import { forwardRef, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Energy, EnergySchema } from '../models/energy.model';
import { EnergyServices } from '../services/energy.service';
import { ResourcesController } from '../controllers/resources.controller';
import { UserModule } from './user.module';
import { CrystalTransactionService } from '../services/crystal-transaction.service';
import { CrystalTransaction, CrystalTransactionSchema } from '../models/crystal-transaction.model';

@Module({
	imports: [
		MongooseModule.forFeature([
			{ name: Energy.name, schema: EnergySchema },
			{ name: CrystalTransaction.name, schema: CrystalTransactionSchema },
		]),
		forwardRef(() => UserModule),
	],
	providers: [EnergyServices, CrystalTransactionService],
	exports: [EnergyServices, CrystalTransactionService],
})
export class ResourcesModule {}
