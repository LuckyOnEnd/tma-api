import { Module } from '@nestjs/common';
import { ResourcesModule } from '../modules/resources.module';
import { DustTransactionService } from './dust-transaction.service';
import { ResourcesController } from '../controllers/resources.controller';
import { UserModule } from '../modules/user.module';
import { TestDustTransactionModule } from './test-dust-transaction.module';

@Module({
	providers: [DustTransactionService],
	imports: [TestDustTransactionModule, ResourcesModule, UserModule],
	controllers: [ResourcesController],
})
export class DustTransactionModule {}
