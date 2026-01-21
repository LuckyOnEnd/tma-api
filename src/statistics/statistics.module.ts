import { Module } from '@nestjs/common';
import { StatisticsService } from './statistics.service';
import { StatisticsController } from './statistics.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { DustTransaction, DustTransactionSchema } from '../models/dust-transaction.model';

@Module({
	providers: [StatisticsService],
	imports: [MongooseModule.forFeature([{ name: DustTransaction.name, schema: DustTransactionSchema }])],
	controllers: [StatisticsController],
})
export class StatisticsModule {}
