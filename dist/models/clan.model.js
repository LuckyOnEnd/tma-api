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
exports.ClanSchema = exports.Clan = exports.CLAN_VALUE = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
var CLAN_VALUE;
(function (CLAN_VALUE) {
    CLAN_VALUE["FIRE"] = "FIRE";
    CLAN_VALUE["WATER"] = "WATER";
    CLAN_VALUE["ROCK"] = "ROCK";
    CLAN_VALUE["SPACE"] = "SPACE";
})(CLAN_VALUE || (exports.CLAN_VALUE = CLAN_VALUE = {}));
let Clan = class Clan {
};
exports.Clan = Clan;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Unique Id' }),
    __metadata("design:type", String)
], Clan.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: CLAN_VALUE.FIRE, description: 'Clan enum value', enum: CLAN_VALUE }),
    (0, mongoose_1.Prop)({ enum: Object.values(CLAN_VALUE) }),
    __metadata("design:type", String)
], Clan.prototype, "value", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Flameborn', description: 'Name or description of the clan' }),
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], Clan.prototype, "text", void 0);
exports.Clan = Clan = __decorate([
    (0, mongoose_1.Schema)()
], Clan);
exports.ClanSchema = mongoose_1.SchemaFactory.createForClass(Clan);
//# sourceMappingURL=clan.model.js.map