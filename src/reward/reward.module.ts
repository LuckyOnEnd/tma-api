import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Reward, RewardSchema } from './reward.schema';
import { UserReward, UserRewardSchema } from '../models/user-reward.model';
import { RewardService } from './reward.service';
import { RewardController } from './reward.controller';
import { BotModule } from '../bot/bot.module';
import { UserModule } from '../modules/user.module';
import { UserRewardRepository } from './user-reward.repository';
import { RewardRepository } from './reward.repository';
import { TestDustTransactionModule } from '../dust-transaction/test-dust-transaction.module';

@Module({
	imports: [
		MongooseModule.forFeature([
			{ name: Reward.name, schema: RewardSchema },
			{ name: UserReward.name, schema: UserRewardSchema },
		]),
		BotModule,
		UserModule,
		TestDustTransactionModule,
	],
	providers: [RewardService, UserRewardRepository, RewardRepository],
	controllers: [RewardController],
})
export class RewardModule {}
