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
exports.RewardSchema = exports.Reward = exports.DEVELOPMENT_REWARD_TYPE = exports.REWARD_COMPETITION_TYPE = void 0;
const mongoose_1 = require("mongoose");
const mongoose_2 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
var REWARD_COMPETITION_TYPE;
(function (REWARD_COMPETITION_TYPE) {
    REWARD_COMPETITION_TYPE["AUTOMATIC"] = "AUTOMATIC";
    REWARD_COMPETITION_TYPE["MANUAL"] = "MANUAL";
})(REWARD_COMPETITION_TYPE || (exports.REWARD_COMPETITION_TYPE = REWARD_COMPETITION_TYPE = {}));
var DEVELOPMENT_REWARD_TYPE;
(function (DEVELOPMENT_REWARD_TYPE) {
    DEVELOPMENT_REWARD_TYPE["YOUTUBE"] = "YOUTUBE";
    DEVELOPMENT_REWARD_TYPE["TELEGRAM"] = "TELEGRAM";
    DEVELOPMENT_REWARD_TYPE["TWITTER"] = "TWITTER";
})(DEVELOPMENT_REWARD_TYPE || (exports.DEVELOPMENT_REWARD_TYPE = DEVELOPMENT_REWARD_TYPE = {}));
let Reward = class Reward extends mongoose_1.Document {
};
exports.Reward = Reward;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Unique Id' }),
    __metadata("design:type", String)
], Reward.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Subscribe to the Youtube channel', description: 'Reward title' }),
    (0, mongoose_2.Prop)({ type: String }),
    __metadata("design:type", String)
], Reward.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: REWARD_COMPETITION_TYPE.AUTOMATIC,
        description: 'Reward competition type',
        enum: REWARD_COMPETITION_TYPE,
    }),
    (0, mongoose_2.Prop)({ type: String }),
    __metadata("design:type", String)
], Reward.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: DEVELOPMENT_REWARD_TYPE.YOUTUBE,
        description: 'Development reward competition type',
        enum: DEVELOPMENT_REWARD_TYPE,
    }),
    (0, mongoose_2.Prop)({ type: String }),
    __metadata("design:type", String)
], Reward.prototype, "development_type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 10_000, description: 'Number of etena dust for reward' }),
    (0, mongoose_2.Prop)({ type: Number }),
    __metadata("design:type", Number)
], Reward.prototype, "points", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'https://www.youtube.com/', description: 'Competition link' }),
    (0, mongoose_2.Prop)({ type: String }),
    __metadata("design:type", String)
], Reward.prototype, "link", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '48299384', description: 'Competition content ( for development )', required: false }),
    (0, mongoose_2.Prop)({ type: String }),
    __metadata("design:type", String)
], Reward.prototype, "content", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'https://www.google.com/youtube.png',
        description: 'Competition image link (when will AWS be connected)',
    }),
    (0, mongoose_2.Prop)({ type: String }),
    __metadata("design:type", String)
], Reward.prototype, "image_url", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2022-09-05 10:46:06.123+01', description: 'Date of the creation' }),
    (0, mongoose_2.Prop)({ type: Date, default: Date.now }),
    __metadata("design:type", Date)
], Reward.prototype, "createdAt", void 0);
exports.Reward = Reward = __decorate([
    (0, mongoose_2.Schema)()
], Reward);
exports.RewardSchema = mongoose_2.SchemaFactory.createForClass(Reward);
//# sourceMappingURL=reward.schema.js.map