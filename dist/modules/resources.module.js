"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResourcesModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const energy_model_1 = require("../models/energy.model");
const energy_service_1 = require("../services/energy.service");
const user_module_1 = require("./user.module");
const crystal_transaction_service_1 = require("../services/crystal-transaction.service");
const crystal_transaction_model_1 = require("../models/crystal-transaction.model");
let ResourcesModule = class ResourcesModule {
};
exports.ResourcesModule = ResourcesModule;
exports.ResourcesModule = ResourcesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: energy_model_1.Energy.name, schema: energy_model_1.EnergySchema },
                { name: crystal_transaction_model_1.CrystalTransaction.name, schema: crystal_transaction_model_1.CrystalTransactionSchema },
            ]),
            (0, common_1.forwardRef)(() => user_module_1.UserModule),
        ],
        providers: [energy_service_1.EnergyServices, crystal_transaction_service_1.CrystalTransactionService],
        exports: [energy_service_1.EnergyServices, crystal_transaction_service_1.CrystalTransactionService],
    })
], ResourcesModule);
//# sourceMappingURL=resources.module.js.map