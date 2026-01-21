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
var SubscriberService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscriberService = void 0;
const common_1 = require("@nestjs/common");
const redis_service_1 = require("./redis.service");
let SubscriberService = SubscriberService_1 = class SubscriberService {
    constructor(redisService) {
        this.redisService = redisService;
        this.logger = new common_1.Logger(SubscriberService_1.name);
        this.CHECKER_CHANNEL = 'CHECKER_CHANNEL';
    }
    async onModuleInit() {
    }
};
exports.SubscriberService = SubscriberService;
exports.SubscriberService = SubscriberService = SubscriberService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [redis_service_1.RedisService])
], SubscriberService);
//# sourceMappingURL=subscriber.service.js.map