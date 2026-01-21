import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TelegrafModule } from 'nestjs-telegraf';
import * as process from 'node:process';
import { BotModule } from './bot/bot.module';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './modules/user.module';
import { SystemGlobalModule } from './modules/systems-global.module';
import { ExceptionsFilter } from './commons/exceptions/exceptions.filter';
import { APP_FILTER } from '@nestjs/core';
import { RewardModule } from './reward/reward.module';
import { CacheModule } from '@nestjs/cache-manager';
import { AuthModule } from './modules/auth.module';
import { ResourcesModule } from './modules/resources.module';
import { WalletModule } from './modules/wallet.module';
import { AuditMiddleware } from './commons/middlewares/audit.middleware';
import { RedisModule } from './redis/redis.module';
import { RabbitmqConfigureModule } from './rabbitmq/rabbitmq-configure.module';
import { RedisService } from './redis/redis.service';
import { EquipmentModule } from './equipment/equipment.module';
import { DustTransactionModule } from './dust-transaction/dust-transaction.module';
import { TestDustTransactionModule } from './dust-transaction/test-dust-transaction.module';
import { StatisticsModule } from './statistics/statistics.module';

@Module({
	imports: [
		ConfigModule.forRoot({
			envFilePath: `${process.env.NODE_ENV ? `.${process.env.NODE_ENV}.env` : '.env'}`,
			isGlobal: true,
		}),
		CacheModule.register({
			ttl: 0,
			max: 100,
			isGlobal: true,
		}),
		TelegrafModule.forRootAsync({
			inject: [ConfigService],
			useFactory: (configService: ConfigService) => ({
				token: configService.get<string>('BOT_TOKEN'),
				// options: {telegram: {testEnv: configService.get<string>('NODE_ENV') === 'development'}}
				options: { telegram: { testEnv: configService.get<string>('NODE_ENV') === 'telegramdev' } },
			}),
		}),
		MongooseModule.forRootAsync({
			inject: [ConfigService],
			useFactory: (configService: ConfigService) => ({
				uri: configService.get<string>('DATABASE_URL'),
				minPoolSize: 2,
				maxPoolSize: 100,
				maxConnecting: 25,
			}),
		}),
		RedisModule.forRoot({
			module: RedisModule,
			global: true,
			useFactory: (configService: ConfigService) =>
				new RedisService({
					port: configService.getOrThrow<string>('REDIS_PORT'),
					host: configService.getOrThrow<string>('REDIS_HOST'),
				}),
			inject: [ConfigService],
		}),
		SystemGlobalModule,
		RabbitmqConfigureModule,
		AuthModule,
		BotModule,
		UserModule,
		RewardModule,
		ResourcesModule,
		WalletModule,
		EquipmentModule,
		DustTransactionModule,
		TestDustTransactionModule,
		StatisticsModule,
	],
	providers: [{ provide: APP_FILTER, useClass: ExceptionsFilter }],
})
export class AppModule {}
// export class AppModule implements NestModule {
//     configure(consumer: MiddlewareConsumer) {
//         consumer
//           .apply(AuditMiddleware)
//           .forRoutes('*');  // Применяем middleware для всех маршрутов
//     }
// }
