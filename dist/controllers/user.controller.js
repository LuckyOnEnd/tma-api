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
exports.UserController = void 0;
const common_1 = require("@nestjs/common");
const user_service_1 = require("../services/user.service");
const swagger_1 = require("@nestjs/swagger");
const success_response_1 = require("../models/response/success.response");
const set_clan_dto_1 = require("../models/dto/set/set-clan.dto");
const validation_pipe_1 = require("../commons/pipes/validation.pipe");
const jwt_auth_decorator_1 = require("../commons/decorators/jwt-auth.decorator");
const user_data_response_1 = require("../models/response/user-data.response");
let UserController = class UserController {
    constructor(userService) {
        this.userService = userService;
    }
    getUserData(req) {
        return this.userService.getUserData(req?.user?._id);
    }
    setUserClan(req, dto) {
        return this.userService.setUserClan(req?.user?.telegram_id, dto);
    }
    deleteUserTest(req) {
        return this.userService.deleteUserTest(req?.user?._id);
    }
    addInvites(req, number) {
        return this.userService.addInvites(req?.user?.telegram_id, number);
    }
    setCurrentUserLevel(req, number) {
        return this.userService.setCurrentUserLevel(req?.user?.telegram_id, number);
    }
    setCurrentUserDust(req, number) {
        return this.userService.setCurrentUserDust(req?.user?.telegram_id, number);
    }
    setCurrentUserCrystals(req, number) {
        return this.userService.setCurrentUserCrystals(req?.user?.telegram_id, number);
    }
    validateUserTelegramId(id) {
        return [405171687].includes(id);
    }
};
exports.UserController = UserController;
__decorate([
    (0, common_1.Get)('/me'),
    (0, swagger_1.ApiOperation)({ summary: 'Get current user data' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: user_data_response_1.UserDataResponse }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "getUserData", null);
__decorate([
    (0, common_1.Put)('/clan'),
    (0, swagger_1.ApiOperation)({ summary: 'Set current user clan' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: success_response_1.SuccessResponse }),
    (0, common_1.UsePipes)(validation_pipe_1.ValidationPipe),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, set_clan_dto_1.SetClanDto]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "setUserClan", null);
__decorate([
    (0, common_1.Delete)('/me'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete current user (DEVELOPMENT)' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: success_response_1.SuccessResponse }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "deleteUserTest", null);
__decorate([
    (0, common_1.Get)('/invites/:number'),
    (0, swagger_1.ApiOperation)({ summary: 'Add invites to current user (DEVELOPMENT)' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: success_response_1.SuccessResponse }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('number')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "addInvites", null);
__decorate([
    (0, common_1.Post)('/level/:number'),
    (0, swagger_1.ApiOperation)({ summary: 'Set current user level (DEVELOPMENT)' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: success_response_1.SuccessResponse }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('number')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "setCurrentUserLevel", null);
__decorate([
    (0, common_1.Post)('/dust/:number'),
    (0, swagger_1.ApiOperation)({ summary: 'Set current user dust amount (DEVELOPMENT)' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: success_response_1.SuccessResponse }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('number')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "setCurrentUserDust", null);
__decorate([
    (0, common_1.Post)('/crystal/:number'),
    (0, swagger_1.ApiOperation)({ summary: 'Set current user crystal amount (DEVELOPMENT)' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: success_response_1.SuccessResponse }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('number')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "setCurrentUserCrystals", null);
exports.UserController = UserController = __decorate([
    (0, swagger_1.ApiTags)('User'),
    (0, common_1.Controller)('/user'),
    __metadata("design:paramtypes", [user_service_1.UserService])
], UserController);
//# sourceMappingURL=user.controller.js.map