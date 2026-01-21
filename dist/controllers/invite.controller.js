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
exports.InviteController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const query_pagination_request_1 = require("../models/request/query-pagination.request");
const filter_user_invites_response_1 = require("../models/response/filter-user-invites.response");
const jwt_auth_decorator_1 = require("../commons/decorators/jwt-auth.decorator");
const invite_service_1 = require("../services/invite.service");
let InviteController = class InviteController {
    constructor(inviteService) {
        this.inviteService = inviteService;
    }
    filterUserInvites(req, query) {
        return this.inviteService.filterUserInvites(req?.user?.telegram_id, query);
    }
};
exports.InviteController = InviteController;
__decorate([
    (0, common_1.Get)('/'),
    (0, swagger_1.ApiOperation)({ summary: 'Filter user invites' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: filter_user_invites_response_1.FilterUserInvitesResponse }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, query_pagination_request_1.QueryPaginationRequest]),
    __metadata("design:returntype", void 0)
], InviteController.prototype, "filterUserInvites", null);
exports.InviteController = InviteController = __decorate([
    (0, swagger_1.ApiTags)('Invite'),
    (0, common_1.Controller)('invite'),
    __metadata("design:paramtypes", [invite_service_1.InviteService])
], InviteController);
//# sourceMappingURL=invite.controller.js.map