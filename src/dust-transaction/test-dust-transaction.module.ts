import { Module } from '@nestjs/common';
import { DustTransactionRepository } from './dust-transaction.repository';
import { MongooseModule } from '@nestjs/mongoose';
import { DustTransaction, DustTransactionSchema } from '../models/dust-transaction.model';

@Module({
	providers: [DustTransactionRepository],
	imports: [MongooseModule.forFeature([{ name: DustTransaction.name, schema: DustTransactionSchema }])],
	exports: [DustTransactionRepository],
})
export class TestDustTransactionModule {}
