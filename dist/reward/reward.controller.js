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
exports.RewardController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const reward_service_1 = require("./reward.service");
const reward_schema_1 = require("./reward.schema");
const success_response_1 = require("../models/response/success.response");
const parse_object_id_pipe_1 = require("../commons/pipes/parse-object-id.pipe");
const jwt_auth_decorator_1 = require("../commons/decorators/jwt-auth.decorator");
const user_reward_model_1 = require("../models/user-reward.model");
let RewardController = class RewardController {
    constructor(rewardService) {
        this.rewardService = rewardService;
    }
    getAllRewards() {
        return this.rewardService.findAllWithCache();
    }
    getUserRewards(req) {
        return this.rewardService.getUserRewards(req?.user?._id);
    }
    setOpenRewardLink(req, id) {
        return this.rewardService.setOpenRewardLink(req?.user?._id, id);
    }
    checkRewardCompetition(req, id) {
        return this.rewardService.checkRewardCompetition(req?.user?._id, req?.user?.telegram_id, id);
    }
};
exports.RewardController = RewardController;
__decorate([
    (0, common_1.Get)('/list'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all rewards' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: [reward_schema_1.Reward] }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], RewardController.prototype, "getAllRewards", null);
__decorate([
    (0, common_1.Get)('/'),
    (0, swagger_1.ApiOperation)({ summary: 'Get user rewards' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: [user_reward_model_1.UserReward] }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], RewardController.prototype, "getUserRewards", null);
__decorate([
    (0, common_1.Patch)('/:id/open'),
    (0, swagger_1.ApiOperation)({ summary: 'Set reward link open' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: user_reward_model_1.UserReward }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], RewardController.prototype, "setOpenRewardLink", null);
__decorate([
    (0, common_1.Patch)('/:id/check'),
    (0, swagger_1.ApiOperation)({ summary: 'Check is reward competition complete ( only for MANUAL rewards )' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: success_response_1.SuccessResponse }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], RewardController.prototype, "checkRewardCompetition", null);
exports.RewardController = RewardController = __decorate([
    (0, swagger_1.ApiTags)('Reward'),
    (0, common_1.Controller)('reward'),
    __metadata("design:paramtypes", [reward_service_1.RewardService])
], RewardController);
//# sourceMappingURL=reward.controller.js.map