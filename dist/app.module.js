"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nestjs_telegraf_1 = require("nestjs-telegraf");
const process = require("node:process");
const bot_module_1 = require("./bot/bot.module");
const mongoose_1 = require("@nestjs/mongoose");
const user_module_1 = require("./modules/user.module");
const systems_global_module_1 = require("./modules/systems-global.module");
const exceptions_filter_1 = require("./commons/exceptions/exceptions.filter");
const core_1 = require("@nestjs/core");
const reward_module_1 = require("./reward/reward.module");
const cache_manager_1 = require("@nestjs/cache-manager");
const auth_module_1 = require("./modules/auth.module");
const resources_module_1 = require("./modules/resources.module");
const wallet_module_1 = require("./modules/wallet.module");
const redis_module_1 = require("./redis/redis.module");
const rabbitmq_configure_module_1 = require("./rabbitmq/rabbitmq-configure.module");
const redis_service_1 = require("./redis/redis.service");
const equipment_module_1 = require("./equipment/equipment.module");
const dust_transaction_module_1 = require("./dust-transaction/dust-transaction.module");
const test_dust_transaction_module_1 = require("./dust-transaction/test-dust-transaction.module");
const statistics_module_1 = require("./statistics/statistics.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                envFilePath: `${process.env.NODE_ENV ? `.${process.env.NODE_ENV}.env` : '.env'}`,
                isGlobal: true,
            }),
            cache_manager_1.CacheModule.register({
                ttl: 0,
                max: 100,
                isGlobal: true,
            }),
            nestjs_telegraf_1.TelegrafModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (configService) => ({
                    token: configService.get('BOT_TOKEN'),
                    options: { telegram: { testEnv: configService.get('NODE_ENV') === 'telegramdev' } },
                }),
            }),
            mongoose_1.MongooseModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (configService) => ({
                    uri: configService.get('DATABASE_URL'),
                    minPoolSize: 2,
                    maxPoolSize: 100,
                    maxConnecting: 25,
                }),
            }),
            redis_module_1.RedisModule.forRoot({
                module: redis_module_1.RedisModule,
                global: true,
                useFactory: (configService) => new redis_service_1.RedisService({
                    port: configService.getOrThrow('REDIS_PORT'),
                    host: configService.getOrThrow('REDIS_HOST'),
                }),
                inject: [config_1.ConfigService],
            }),
            systems_global_module_1.SystemGlobalModule,
            rabbitmq_configure_module_1.RabbitmqConfigureModule,
            auth_module_1.AuthModule,
            bot_module_1.BotModule,
            user_module_1.UserModule,
            reward_module_1.RewardModule,
            resources_module_1.ResourcesModule,
            wallet_module_1.WalletModule,
            equipment_module_1.EquipmentModule,
            dust_transaction_module_1.DustTransactionModule,
            test_dust_transaction_module_1.TestDustTransactionModule,
            statistics_module_1.StatisticsModule,
        ],
        providers: [{ provide: core_1.APP_FILTER, useClass: exceptions_filter_1.ExceptionsFilter }],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map