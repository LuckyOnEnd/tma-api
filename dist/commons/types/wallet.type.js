"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletAddress = exports.CheckTonProof = exports.CheckTonProofError = exports.CheckTonProofSuccess = exports.CheckProofPayload = exports.GenerateTonProofPayload = void 0;
const zod_1 = require("zod");
const TonAddress = zod_1.z.string();
exports.GenerateTonProofPayload = zod_1.z.object({
    payload: zod_1.z.string(),
});
const TonDomain = zod_1.z.object({
    lengthBytes: zod_1.z.number(),
    value: zod_1.z.string(),
});
const TonProof = zod_1.z.object({
    domain: TonDomain,
    payload: zod_1.z.string(),
    signature: zod_1.z.string(),
    state_init: zod_1.z.string(),
    timestamp: zod_1.z.number(),
});
const TonNetwork = zod_1.z.union([
    zod_1.z.literal('-239').transform(() => 'MAINNET'),
    zod_1.z.literal('-3').transform(() => 'TESTNET'),
]);
exports.CheckProofPayload = zod_1.z.object({
    address: TonAddress,
    network: TonNetwork,
    proof: TonProof,
});
exports.CheckTonProofSuccess = zod_1.z.object({
    token: zod_1.z.string(),
});
exports.CheckTonProofError = zod_1.z.object({
    error: zod_1.z.string(),
});
exports.CheckTonProof = zod_1.z.union([exports.CheckTonProofSuccess, exports.CheckTonProofError]);
exports.WalletAddress = zod_1.z.object({
    address: zod_1.z.string(),
});
//# sourceMappingURL=wallet.type.js.map