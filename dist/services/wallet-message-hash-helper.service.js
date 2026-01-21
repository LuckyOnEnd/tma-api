"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletMessageHashHelperService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
let WalletMessageHashHelperService = class WalletMessageHashHelperService {
    async createFullMessageHash(proof, parsedAddress, network) {
        const wc = this.createWorkChainBuffer(parsedAddress.workChain);
        const ts = this.createTimestampBuffer(proof.timestamp);
        const dl = this.createDomainLengthBuffer(proof.domain.value.length);
        const msg = this.createMessageBuffer(proof, parsedAddress, wc, ts, dl);
        const msgHash = (0, crypto_1.createHash)('sha256').update(msg).digest();
        return this.createFullTonConnectMessageHash(msgHash);
    }
    createWorkChainBuffer(workChain) {
        const wc = Buffer.alloc(4);
        wc.writeInt32BE(workChain);
        return wc;
    }
    createTimestampBuffer(timestamp) {
        const ts = Buffer.alloc(8);
        ts.writeBigUint64LE(BigInt(timestamp));
        return ts;
    }
    createDomainLengthBuffer(domainLength) {
        const dl = Buffer.alloc(4);
        dl.writeUint32LE(domainLength);
        return dl;
    }
    createMessageBuffer(proof, parsedAddress, wc, ts, dl) {
        const tonProofPrefix = 'ton-proof-item-v2/';
        return Buffer.concat([
            Buffer.from(tonProofPrefix),
            wc,
            parsedAddress.hash,
            dl,
            Buffer.from(proof.domain.value),
            ts,
            Buffer.from(proof.payload),
        ]);
    }
    createFullTonConnectMessageHash(msgHash) {
        const tonConnectPrefix = 'ton-connect';
        const fullMsg = Buffer.concat([
            Buffer.from([0xff, 0xff]),
            Buffer.from(tonConnectPrefix),
            msgHash,
        ]);
        return (0, crypto_1.createHash)('sha256').update(fullMsg).digest();
    }
};
exports.WalletMessageHashHelperService = WalletMessageHashHelperService;
exports.WalletMessageHashHelperService = WalletMessageHashHelperService = __decorate([
    (0, common_1.Injectable)()
], WalletMessageHashHelperService);
//# sourceMappingURL=wallet-message-hash-helper.service.js.map