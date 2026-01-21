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
exports.TelegramAuthGuard = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const config_1 = require("@nestjs/config");
let TelegramAuthGuard = class TelegramAuthGuard {
    constructor(configService) {
        this.configService = configService;
    }
    canActivate(context) {
        const req = context.switchToHttp().getRequest();
        const authHeader = req?.header('X-TG-Init-Data');
        if (!authHeader)
            throw new common_1.UnauthorizedException({ message: 'Missing required authorization fields' });
        const tgInitData = JSON.parse(authHeader);
        if (!tgInitData || !tgInitData?.hash)
            throw new common_1.UnauthorizedException({ message: 'Missing required authorization fields' });
        if (this.configService.get("NODE_ENV") !== 'development' && !this.checkTelegramIdentity(tgInitData))
            throw new common_1.UnauthorizedException({ message: 'User is not authorized' });
        req.tgData = { ...tgInitData, user: JSON.parse(tgInitData.user) };
        return true;
    }
    checkTelegramIdentity(data) {
        try {
            const receivedHash = data.hash;
            const dataCheckString = this.getSortedCheckSum(data);
            const secretKey = this.createSecretKey();
            const calculatedHash = this.getCheckSumHash(secretKey, dataCheckString);
            return calculatedHash === receivedHash;
        }
        catch (err) {
            throw new common_1.UnauthorizedException({ message: 'Wrong TelegramIdentity' });
        }
    }
    getSortedCheckSum(data) {
        return Object.keys(data)
            .filter(key => key !== 'hash')
            .sort()
            .map(key => `${key}=${data[key]}`)
            .join('\n');
    }
    createSecretKey() {
        return (0, crypto_1.createHmac)('sha256', 'WebAppData')
            .update(this.configService.get('BOT_TOKEN'))
            .digest();
    }
    getCheckSumHash(secretKey, dataCheckString) {
        return (0, crypto_1.createHmac)('sha256', secretKey)
            .update(dataCheckString)
            .digest('hex');
    }
};
exports.TelegramAuthGuard = TelegramAuthGuard;
exports.TelegramAuthGuard = TelegramAuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], TelegramAuthGuard);
//# sourceMappingURL=telegram-auth.guard.js.map