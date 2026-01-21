import { Module } from '@nestjs/common';
import { UserService } from '../services/user.service';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from '../models/user.model';
import { UserController } from '../controllers/user.controller';
import { ClanService } from '../services/clan.service';
import { Clan, ClanSchema } from '../models/clan.model';
import { InviteController } from '../controllers/invite.controller';
import { InviteService } from '../services/invite.service';
import { UserBalanceService } from '../services/user-balance.service';
import { ResourcesModule } from './resources.module';
import { UserRepositoryService } from '../services/user-repository.service';
import { TestDustTransactionModule } from '../dust-transaction/test-dust-transaction.module';

@Module({
	imports: [
		MongooseModule.forFeature([
			{ name: User.name, schema: UserSchema },
			{ name: Clan.name, schema: ClanSchema },
		]),
		ResourcesModule,
		TestDustTransactionModule
	],
	providers: [UserService, ClanService, InviteService, UserBalanceService, UserRepositoryService],
	controllers: [UserController, InviteController],
	exports: [UserService, UserBalanceService, UserBalanceService],
})
export class UserModule {}
