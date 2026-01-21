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
exports.UserEquipmentRepository = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_equipment_schema_1 = require("./user-equipment.schema");
let UserEquipmentRepository = class UserEquipmentRepository {
    constructor(userEquipmentModel) {
        this.userEquipmentModel = userEquipmentModel;
    }
    async find(query) {
        return this.userEquipmentModel.find(query).lean().exec();
    }
    async findOne(query) {
        return this.userEquipmentModel.findOne(query).lean().exec();
    }
    async create(data) {
        return this.userEquipmentModel.create(data);
    }
    async updateOne(query, update) {
        return this.userEquipmentModel.updateOne(query, update);
    }
    async updateMany(query, update) {
        return this.userEquipmentModel.updateMany(query, update);
    }
    async findWithEquipment(user_id, category) {
        return this.userEquipmentModel
            .find({ user_id })
            .populate({
            path: 'equipment_id',
            match: { category },
            select: '_id',
        })
            .lean()
            .exec();
    }
};
exports.UserEquipmentRepository = UserEquipmentRepository;
exports.UserEquipmentRepository = UserEquipmentRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_equipment_schema_1.UserEquipment.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], UserEquipmentRepository);
//# sourceMappingURL=user-equipment.repository.js.map