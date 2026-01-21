"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletPayloadService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const wallet_model_1 = require("../models/wallet.model");
let WalletPayloadService = class WalletPayloadService {
    generatePayload() {
        const randomBits = this.generateRandomBits();
        const currentTime = this.getCurrentTimeInSeconds();
        const expirationTime = this.createExpirationTimeBuffer(currentTime, wallet_model_1.PAYLOAD_TTL);
        const payload = this.combineBuffers(randomBits, expirationTime);
        const signature = this.calculateHmacSignature(payload, process.env.SHARED_WALLET_SECRET);
        const finalPayload = this.combineBuffers(payload, signature);
        return this.convertBufferToHex(finalPayload);
    }
    generateRandomBits(length = 8) {
        return (0, crypto_1.randomBytes)(length);
    }
    getCurrentTimeInSeconds() {
        return Math.floor(Date.now() / 1000);
    }
    createExpirationTimeBuffer(currentTime, ttl) {
        const expirationTime = Buffer.alloc(8);
        expirationTime.writeBigUint64BE(BigInt(currentTime + ttl));
        return expirationTime;
    }
    calculateHmacSignature(payload, secret) {
        const hmac = (0, crypto_1.createHmac)("sha256", secret);
        hmac.update(payload);
        return hmac.digest();
    }
    combineBuffers(...buffers) {
        return Buffer.concat(buffers);
    }
    convertBufferToHex(buffer, start = 0, end = 32) {
        return buffer.subarray(start, end).toString("hex");
    }
};
exports.WalletPayloadService = WalletPayloadService;
exports.WalletPayloadService = WalletPayloadService = __decorate([
    (0, common_1.Injectable)()
], WalletPayloadService);
//# sourceMappingURL=wallet-payload.service.js.map