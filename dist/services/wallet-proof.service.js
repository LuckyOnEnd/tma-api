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
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletProofService = void 0;
const common_1 = require("@nestjs/common");
const wallet_type_1 = require("../commons/types/wallet.type");
const crypto_1 = require("crypto");
const core_1 = require("@ton/core");
const process = require("node:process");
const nacl = require("tweetnacl");
const wallet_public_key_helper_service_1 = require("./wallet-public-key-helper.service");
const wallet_message_hash_helper_service_1 = require("./wallet-message-hash-helper.service");
const wallet_model_1 = require("../models/wallet.model");
let WalletProofService = class WalletProofService {
    constructor(walletMessageHashHelperService, walletPublicKeyHelperService) {
        this.walletMessageHashHelperService = walletMessageHashHelperService;
        this.walletPublicKeyHelperService = walletPublicKeyHelperService;
    }
    async checkProof(data) {
        const { proof, address, network } = wallet_type_1.CheckProofPayload.parse(data);
        const payload = Buffer.from(proof.payload, 'hex');
        this.validatePayloadLength(payload);
        this.validatePayloadSignature(payload);
        const now = Math.floor(Date.now() / 1000);
        this.validatePayloadExpired(payload, now);
        this.isTonProofExpired(proof, now);
        this.validateDomain(proof.domain);
        const parsedAddress = core_1.Address.parse(address);
        const fullMsgHash = await this.walletMessageHashHelperService.createFullMessageHash(proof, parsedAddress, network);
        const public_key = await this.walletPublicKeyHelperService.getPublicKey(proof, network, parsedAddress);
        this.verifySignature(fullMsgHash, proof.signature, public_key);
        return { success: true };
    }
    validatePayloadLength(payload) {
        if (payload.length !== 32)
            throw new common_1.HttpException('Invalid payload length', common_1.HttpStatus.BAD_REQUEST);
    }
    validatePayloadSignature(payload) {
        const mac = (0, crypto_1.createHmac)('sha256', process.env.SHARED_WALLET_SECRET);
        mac.update(payload.subarray(0, 16));
        const payloadSignatureBytes = mac.digest();
        if (!payload.subarray(16).equals(payloadSignatureBytes.subarray(0, 16)))
            throw new common_1.HttpException('Invalid payload signature', common_1.HttpStatus.BAD_REQUEST);
    }
    validatePayloadExpired(payload, now) {
        const expireBytes = payload.subarray(8, 16);
        const expireTime = expireBytes.readBigUint64BE();
        if (BigInt(now) > expireTime)
            throw new common_1.HttpException('Payload expired', common_1.HttpStatus.BAD_REQUEST);
    }
    isTonProofExpired(proof, now) {
        if (now > proof.timestamp + wallet_model_1.PROOF_TTL)
            throw new common_1.HttpException('Ton proof has been expired', common_1.HttpStatus.BAD_REQUEST);
    }
    validateDomain(domain) {
        if (!domain)
            throw new common_1.HttpException('Domain is required', common_1.HttpStatus.BAD_REQUEST);
        if (domain.value !== process.env.PROOF_DOMAIN && domain.lengthBytes !== domain.value.length)
            throw new common_1.HttpException('Invalid domain', common_1.HttpStatus.BAD_REQUEST);
    }
    verifySignature(fullMsgHash, signature, pubkey) {
        const proofSignatureBytes = Buffer.from(signature, 'base64');
        const t = nacl;
        if (!nacl.sign.detached.verify(fullMsgHash, proofSignatureBytes, pubkey))
            throw new common_1.HttpException('Verification failed', common_1.HttpStatus.BAD_REQUEST);
    }
};
exports.WalletProofService = WalletProofService;
exports.WalletProofService = WalletProofService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [wallet_message_hash_helper_service_1.WalletMessageHashHelperService,
        wallet_public_key_helper_service_1.WalletPublicKeyHelperService])
], WalletProofService);
//# sourceMappingURL=wallet-proof.service.js.map