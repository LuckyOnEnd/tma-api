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
exports.UserEquipmentService = void 0;
const common_1 = require("@nestjs/common");
const user_equipment_repository_1 = require("./user-equipment.repository");
let UserEquipmentService = class UserEquipmentService {
    constructor(userEquipmentRepository) {
        this.userEquipmentRepository = userEquipmentRepository;
    }
    async getUserEquipments(_id) {
        return this.userEquipmentRepository.find({ user_id: _id });
    }
    async createUserEquipment(user_id, equipment_id) {
        return this.userEquipmentRepository.create({ user_id, equipment_id });
    }
    async getUserEquipmentById(user_id, equipment_id) {
        return this.userEquipmentRepository.findOne({ user_id, equipment_id });
    }
    async getUserEquipment(user_id, _id) {
        const userEquipment = await this.userEquipmentRepository.findOne({ user_id, _id });
        if (!userEquipment)
            throw new common_1.HttpException(`No such equipment with id ${_id}`, common_1.HttpStatus.NOT_FOUND);
        return userEquipment;
    }
    async updateEquipmentSlot(_id, data) {
        return await this.userEquipmentRepository.updateOne({ _id }, { $set: { slot: data.slot } });
    }
    async updateOldUserEquipmentByCategory(user_id, category, slot) {
        const userEquipments = await this.userEquipmentRepository.findWithEquipment(user_id, category);
        const equipmentIds = userEquipments.map((item) => item.equipment_id._id);
        return await this.userEquipmentRepository.updateMany({ equipment_id: { $in: equipmentIds } }, { $set: { slot: slot } });
    }
};
exports.UserEquipmentService = UserEquipmentService;
exports.UserEquipmentService = UserEquipmentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [user_equipment_repository_1.UserEquipmentRepository])
], UserEquipmentService);
//# sourceMappingURL=user-equipment.service.js.map