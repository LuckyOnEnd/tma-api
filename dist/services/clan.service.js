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
exports.ClanService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const clan_model_1 = require("../models/clan.model");
const mongoose_2 = require("mongoose");
const base_cache_repository_1 = require("../repository/base-cache.repository");
const cache_manager_1 = require("@nestjs/cache-manager");
let ClanService = class ClanService extends base_cache_repository_1.BaseCacheRepository {
    constructor(clanRepository, cacheManager) {
        super(clanRepository, cacheManager);
        this.clanRepository = clanRepository;
    }
    async getClanByValue(value) {
        const clan = await this.clanRepository.findOne({ value });
        if (!clan)
            throw new common_1.HttpException('No Clan Found', common_1.HttpStatus.NOT_FOUND);
        return clan;
    }
    async seed() {
        const clan = await this.clanRepository.findOne();
        if (!clan) {
            const clans = [
                { value: clan_model_1.CLAN_VALUE.WATER, text: 'The Tideseekers' },
                { value: clan_model_1.CLAN_VALUE.FIRE, text: 'Flameborn' },
                { value: clan_model_1.CLAN_VALUE.ROCK, text: 'Terraguardians' },
                { value: clan_model_1.CLAN_VALUE.SPACE, text: 'The Voidwalkers' },
            ];
            await this.clanRepository.insertMany(clans);
        }
    }
    async onApplicationBootstrap() {
        await this.seed();
    }
};
exports.ClanService = ClanService;
exports.ClanService = ClanService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(clan_model_1.Clan.name)),
    __param(1, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [mongoose_2.Model, Object])
], ClanService);
//# sourceMappingURL=clan.service.js.map