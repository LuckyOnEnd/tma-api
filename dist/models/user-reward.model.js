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
exports.UserRewardSchema = exports.UserReward = void 0;
const mongoose_1 = require("mongoose");
const mongoose_2 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
const user_model_1 = require("./user.model");
const reward_schema_1 = require("../reward/reward.schema");
let UserReward = class UserReward extends mongoose_1.Document {
};
exports.UserReward = UserReward;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Unique Id' }),
    __metadata("design:type", String)
], UserReward.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user' }),
    (0, mongoose_2.Prop)({ type: mongoose_1.Types.ObjectId, ref: user_model_1.User.name, required: true }),
    __metadata("design:type", String)
], UserReward.prototype, "user_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated reward' }),
    (0, mongoose_2.Prop)({ type: mongoose_1.Types.ObjectId, ref: reward_schema_1.Reward.name, required: true }),
    __metadata("design:type", String)
], UserReward.prototype, "reward_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2022-09-05 10:46:06.123+01', description: 'Completion date and time of the reward' }),
    (0, mongoose_2.Prop)({ type: Date }),
    __metadata("design:type", Date)
], UserReward.prototype, "finished_date", void 0);
exports.UserReward = UserReward = __decorate([
    (0, mongoose_2.Schema)()
], UserReward);
exports.UserRewardSchema = mongoose_2.SchemaFactory.createForClass(UserReward);
//# sourceMappingURL=user-reward.model.js.map