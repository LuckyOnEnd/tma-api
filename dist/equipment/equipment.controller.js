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
exports.EquipmentController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const equipment_service_1 = require("./equipment.service");
const jwt_auth_decorator_1 = require("../commons/decorators/jwt-auth.decorator");
const parse_object_id_pipe_1 = require("../commons/pipes/parse-object-id.pipe");
const validation_pipe_1 = require("../commons/pipes/validation.pipe");
const slot_request_1 = require("../models/request/slot.request");
const user_equipment_service_1 = require("./user-equipment.service");
let EquipmentController = class EquipmentController {
    constructor(equipmentService, userEquipmentService) {
        this.equipmentService = equipmentService;
        this.userEquipmentService = userEquipmentService;
    }
    getGroupedEquipments() {
        return this.equipmentService.getGroupedEquipments();
    }
    processBuyEquipment(req, id) {
        return this.equipmentService.processBuyEquipment(req?.user?._id, id);
    }
    getUserEquipments(req) {
        return this.userEquipmentService.getUserEquipments(req?.user?._id);
    }
    setUserEquipmentSlot(req, id, data) {
        return this.equipmentService.setUserEquipmentSlot(req?.user?._id, id, data);
    }
};
exports.EquipmentController = EquipmentController;
__decorate([
    (0, common_1.Get)('/list'),
    (0, swagger_1.ApiOperation)({ summary: 'Get grouped equipments' }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EquipmentController.prototype, "getGroupedEquipments", null);
__decorate([
    (0, common_1.Post)('/:id/buy'),
    (0, swagger_1.ApiOperation)({ summary: 'Buy equipment by id' }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EquipmentController.prototype, "processBuyEquipment", null);
__decorate([
    (0, common_1.Get)('/'),
    (0, swagger_1.ApiOperation)({ summary: 'Get current user equipments' }),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EquipmentController.prototype, "getUserEquipments", null);
__decorate([
    (0, common_1.Patch)('/:id/slot'),
    (0, swagger_1.ApiOperation)({ summary: 'Set user equipment to slot' }),
    (0, common_1.UsePipes)(validation_pipe_1.ValidationPipe),
    (0, jwt_auth_decorator_1.JwtAuth)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, slot_request_1.SlotRequest]),
    __metadata("design:returntype", void 0)
], EquipmentController.prototype, "setUserEquipmentSlot", null);
exports.EquipmentController = EquipmentController = __decorate([
    (0, swagger_1.ApiTags)('Equipment'),
    (0, common_1.Controller)('equipment'),
    __metadata("design:paramtypes", [equipment_service_1.EquipmentService,
        user_equipment_service_1.UserEquipmentService])
], EquipmentController);
//# sourceMappingURL=equipment.controller.js.map