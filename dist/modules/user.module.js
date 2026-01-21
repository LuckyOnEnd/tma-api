"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModule = void 0;
const common_1 = require("@nestjs/common");
const user_service_1 = require("../services/user.service");
const mongoose_1 = require("@nestjs/mongoose");
const user_model_1 = require("../models/user.model");
const user_controller_1 = require("../controllers/user.controller");
const clan_service_1 = require("../services/clan.service");
const clan_model_1 = require("../models/clan.model");
const invite_controller_1 = require("../controllers/invite.controller");
const invite_service_1 = require("../services/invite.service");
const user_balance_service_1 = require("../services/user-balance.service");
const resources_module_1 = require("./resources.module");
const user_repository_service_1 = require("../services/user-repository.service");
const test_dust_transaction_module_1 = require("../dust-transaction/test-dust-transaction.module");
let UserModule = class UserModule {
};
exports.UserModule = UserModule;
exports.UserModule = UserModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: user_model_1.User.name, schema: user_model_1.UserSchema },
                { name: clan_model_1.Clan.name, schema: clan_model_1.ClanSchema },
            ]),
            resources_module_1.ResourcesModule,
            test_dust_transaction_module_1.TestDustTransactionModule
        ],
        providers: [user_service_1.UserService, clan_service_1.ClanService, invite_service_1.InviteService, user_balance_service_1.UserBalanceService, user_repository_service_1.UserRepositoryService],
        controllers: [user_controller_1.UserController, invite_controller_1.InviteController],
        exports: [user_service_1.UserService, user_balance_service_1.UserBalanceService, user_balance_service_1.UserBalanceService],
    })
], UserModule);
//# sourceMappingURL=user.module.js.map