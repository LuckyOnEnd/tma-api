"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletModule = void 0;
const common_1 = require("@nestjs/common");
const wallet_controller_1 = require("../controllers/wallet.controller");
const wallet_service_1 = require("../services/wallet.service");
const wallet_payload_service_1 = require("../services/wallet-payload.service");
const wallet_proof_service_1 = require("../services/wallet-proof.service");
const mongoose_1 = require("@nestjs/mongoose");
const wallet_model_1 = require("../models/wallet.model");
const wallet_message_hash_helper_service_1 = require("../services/wallet-message-hash-helper.service");
const wallet_public_key_helper_service_1 = require("../services/wallet-public-key-helper.service");
const user_wallet_model_1 = require("../models/user-wallet.model");
const user_wallet_service_1 = require("../services/user-wallet.service");
let WalletModule = class WalletModule {
};
exports.WalletModule = WalletModule;
exports.WalletModule = WalletModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: wallet_model_1.Wallet.name, schema: wallet_model_1.WalletSchema },
                { name: user_wallet_model_1.UserWallet.name, schema: user_wallet_model_1.UserWalletSchema }
            ])
        ],
        providers: [
            wallet_service_1.WalletsService,
            user_wallet_service_1.UserWalletService,
            wallet_payload_service_1.WalletPayloadService,
            wallet_proof_service_1.WalletProofService,
            wallet_message_hash_helper_service_1.WalletMessageHashHelperService,
            wallet_public_key_helper_service_1.WalletPublicKeyHelperService
        ],
        controllers: [wallet_controller_1.WalletController]
    })
], WalletModule);
//# sourceMappingURL=wallet.module.js.map