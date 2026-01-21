"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TestDustTransactionModule = void 0;
const common_1 = require("@nestjs/common");
const dust_transaction_repository_1 = require("./dust-transaction.repository");
const mongoose_1 = require("@nestjs/mongoose");
const dust_transaction_model_1 = require("../models/dust-transaction.model");
let TestDustTransactionModule = class TestDustTransactionModule {
};
exports.TestDustTransactionModule = TestDustTransactionModule;
exports.TestDustTransactionModule = TestDustTransactionModule = __decorate([
    (0, common_1.Module)({
        providers: [dust_transaction_repository_1.DustTransactionRepository],
        imports: [mongoose_1.MongooseModule.forFeature([{ name: dust_transaction_model_1.DustTransaction.name, schema: dust_transaction_model_1.DustTransactionSchema }])],
        exports: [dust_transaction_repository_1.DustTransactionRepository],
    })
], TestDustTransactionModule);
//# sourceMappingURL=test-dust-transaction.module.js.map