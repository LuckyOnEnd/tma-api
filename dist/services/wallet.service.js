"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const wallet_model_1 = require("../models/wallet.model");
const wallet_proof_service_1 = require("./wallet-proof.service");
const wallet_payload_service_1 = require("./wallet-payload.service");
const user_wallet_service_1 = require("./user-wallet.service");
let WalletsService = class WalletsService {
    constructor(walletRepository, walletProofService, walletPayloadService, userWalletService) {
        this.walletRepository = walletRepository;
        this.walletProofService = walletProofService;
        this.walletPayloadService = walletPayloadService;
        this.userWalletService = userWalletService;
    }
    async getUserWallet(user_id) {
        const wallet = await this.walletRepository.findOne({ user_id }, { _id: 1, connection_status: 1, address: 1 })
            .lean()
            .exec();
        if (!wallet)
            throw new common_1.HttpException("User wallet not found", common_1.HttpStatus.BAD_REQUEST);
        return wallet;
    }
    async create(user_id, payload) {
        return await this.walletRepository.create({ user_id, payload });
    }
    async processGeneratePayload(user_id) {
        const payloadHex = this.walletPayloadService.generatePayload();
        await this.deleteUserWallet(user_id);
        await this.create(user_id, payloadHex);
        return { payload: payloadHex };
    }
    async connect(user_id, data) {
        const wallet = await this.getUserWalletById(user_id);
        if (wallet.connection_status === wallet_model_1.WALLET_CONNECTION_STATUS.SUCCESS)
            throw new common_1.HttpException('Wallet is already connected', common_1.HttpStatus.NOT_FOUND);
        if (wallet.payload !== data.proof.payload)
            throw new common_1.HttpException("Invalid payload", common_1.HttpStatus.BAD_REQUEST);
        await this.walletProofService.checkProof(data);
        wallet.connection_status = wallet_model_1.WALLET_CONNECTION_STATUS.SUCCESS;
        wallet.address = data.address;
        await wallet.save();
        await this.userWalletService.processAddUserWallet(user_id, data.address);
        return { success: true };
    }
    async disconnect(user_id) {
        const result = await this.deleteUserWallet(user_id);
        return { success: result.deletedCount > 0 };
    }
    async deleteUserWallet(user_id) {
        return await this.walletRepository.deleteOne({ user_id }).lean().exec();
    }
    async getUserWalletById(user_id) {
        const wallet = await this.walletRepository.findOne({ user_id }, { connection_status: 1, payload: 1, address: 1 }).exec();
        if (!wallet)
            throw new common_1.HttpException(`User wallet not found`, common_1.HttpStatus.BAD_REQUEST);
        return wallet;
    }
};
exports.WalletsService = WalletsService;
exports.WalletsService = WalletsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(wallet_model_1.Wallet.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        wallet_proof_service_1.WalletProofService,
        wallet_payload_service_1.WalletPayloadService,
        user_wallet_service_1.UserWalletService])
], WalletsService);
//# sourceMappingURL=wallet.service.js.map