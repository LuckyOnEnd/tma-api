"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DustTransactionModule = void 0;
const common_1 = require("@nestjs/common");
const resources_module_1 = require("../modules/resources.module");
const dust_transaction_service_1 = require("./dust-transaction.service");
const resources_controller_1 = require("../controllers/resources.controller");
const user_module_1 = require("../modules/user.module");
const test_dust_transaction_module_1 = require("./test-dust-transaction.module");
let DustTransactionModule = class DustTransactionModule {
};
exports.DustTransactionModule = DustTransactionModule;
exports.DustTransactionModule = DustTransactionModule = __decorate([
    (0, common_1.Module)({
        providers: [dust_transaction_service_1.DustTransactionService],
        imports: [test_dust_transaction_module_1.TestDustTransactionModule, resources_module_1.ResourcesModule, user_module_1.UserModule],
        controllers: [resources_controller_1.ResourcesController],
    })
], DustTransactionModule);
//# sourceMappingURL=dust-transaction.module.js.map