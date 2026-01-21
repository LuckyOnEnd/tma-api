"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RewardModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const reward_schema_1 = require("./reward.schema");
const user_reward_model_1 = require("../models/user-reward.model");
const reward_service_1 = require("./reward.service");
const reward_controller_1 = require("./reward.controller");
const bot_module_1 = require("../bot/bot.module");
const user_module_1 = require("../modules/user.module");
const user_reward_repository_1 = require("./user-reward.repository");
const reward_repository_1 = require("./reward.repository");
const test_dust_transaction_module_1 = require("../dust-transaction/test-dust-transaction.module");
let RewardModule = class RewardModule {
};
exports.RewardModule = RewardModule;
exports.RewardModule = RewardModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: reward_schema_1.Reward.name, schema: reward_schema_1.RewardSchema },
                { name: user_reward_model_1.UserReward.name, schema: user_reward_model_1.UserRewardSchema },
            ]),
            bot_module_1.BotModule,
            user_module_1.UserModule,
            test_dust_transaction_module_1.TestDustTransactionModule,
        ],
        providers: [reward_service_1.RewardService, user_reward_repository_1.UserRewardRepository, reward_repository_1.RewardRepository],
        controllers: [reward_controller_1.RewardController],
    })
], RewardModule);
//# sourceMappingURL=reward.module.js.map