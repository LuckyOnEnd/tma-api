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
exports.WalletController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const wallet_service_1 = require("../services/wallet.service");
const jwt_auth_decorator_1 = require("../commons/decorators/jwt-auth.decorator");
const payload_response_1 = require("../models/response/payload.response");
const success_response_1 = require("../models/response/success.response");
const wallet_model_1 = require("../models/wallet.model");
let WalletController = class WalletController {
    constructor(walletsService) {
        this.walletsService = walletsService;
    }
    getUserWallet(req) {
        return this.walletsService.getUserWallet(req?.user?._id);
    }
    generatePayload(req) {
        return this.walletsService.processGeneratePayload(req?.user?._id);
    }
    connect(req, body) {
        return this.walletsService.connect(req?.user?._id, body);
    }
    disconnect(req) {
        return this.walletsService.disconnect(req?.user?._id);
    }
};
exports.WalletController = WalletController;
__decorate([
    (0, common_1.Get)('/'),
    (0, swagger_1.ApiOperation)({ summary: 'Get user wallet' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: wallet_model_1.Wallet }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WalletController.prototype, "getUserWallet", null);
__decorate([
    (0, common_1.Post)('/generate-payload'),
    (0, swagger_1.ApiOperation)({ summary: 'Generate payload for proof wallet' }),
    (0, swagger_1.ApiResponse)({ status: 201, type: payload_response_1.PayloadResponse }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WalletController.prototype, "generatePayload", null);
__decorate([
    (0, common_1.Post)('/connect'),
    (0, swagger_1.ApiOperation)({ summary: 'Validate proof and connect wallet to user account' }),
    (0, swagger_1.ApiResponse)({ status: 201, type: success_response_1.SuccessResponse }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], WalletController.prototype, "connect", null);
__decorate([
    (0, common_1.Delete)('/disconnect'),
    (0, swagger_1.ApiOperation)({ summary: 'Disconnect wallet from user account' }),
    (0, swagger_1.ApiResponse)({ status: 201, type: success_response_1.SuccessResponse }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WalletController.prototype, "disconnect", null);
exports.WalletController = WalletController = __decorate([
    (0, swagger_1.ApiTags)('Wallet'),
    (0, common_1.Controller)('wallet'),
    __metadata("design:paramtypes", [wallet_service_1.WalletsService])
], WalletController);
//# sourceMappingURL=wallet.controller.js.map