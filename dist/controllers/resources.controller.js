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
exports.ResourcesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const success_response_1 = require("../models/response/success.response");
const jwt_auth_decorator_1 = require("../commons/decorators/jwt-auth.decorator");
const create_dust_transaction_dto_1 = require("../models/dto/create/create-dust-transaction.dto");
const validation_pipe_1 = require("../commons/pipes/validation.pipe");
const dust_transaction_service_1 = require("../dust-transaction/dust-transaction.service");
let ResourcesController = class ResourcesController {
    constructor(dustTransactionService) {
        this.dustTransactionService = dustTransactionService;
    }
    addDustTransaction(req, dto) {
        return this.dustTransactionService.addDustTransaction(req?.user?._id, dto);
    }
};
exports.ResourcesController = ResourcesController;
__decorate([
    (0, common_1.Post)('/transaction'),
    (0, swagger_1.ApiOperation)({ summary: 'Add dust transaction to user' }),
    (0, swagger_1.ApiResponse)({ status: 201, type: success_response_1.SuccessResponse }),
    (0, common_1.UsePipes)(validation_pipe_1.ValidationPipe),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_dust_transaction_dto_1.CreateDustTransactionDto]),
    __metadata("design:returntype", void 0)
], ResourcesController.prototype, "addDustTransaction", null);
exports.ResourcesController = ResourcesController = __decorate([
    (0, swagger_1.ApiTags)('Resources'),
    (0, common_1.Controller)('dust'),
    __metadata("design:paramtypes", [dust_transaction_service_1.DustTransactionService])
], ResourcesController);
//# sourceMappingURL=resources.controller.js.map