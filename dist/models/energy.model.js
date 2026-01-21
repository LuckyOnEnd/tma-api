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
exports.EnergySchema = exports.Energy = exports.INACCURACY_OF_MEASUREMENTS_AMOUNT = exports.DEDUCTION_AMOUNT = exports.ENERGY_RECOVER_TIMEOUT = exports.MAX_ENERGY_AMOUNT = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const swagger_1 = require("@nestjs/swagger");
exports.MAX_ENERGY_AMOUNT = 500;
exports.ENERGY_RECOVER_TIMEOUT = 30;
exports.DEDUCTION_AMOUNT = -100;
exports.INACCURACY_OF_MEASUREMENTS_AMOUNT = 5;
let Energy = class Energy {
};
exports.Energy = Energy;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Unique Id' }),
    __metadata("design:type", String)
], Energy.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100, description: 'User current energy', default: exports.MAX_ENERGY_AMOUNT }),
    (0, mongoose_1.Prop)({ type: Number, default: exports.MAX_ENERGY_AMOUNT }),
    __metadata("design:type", Number)
], Energy.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2022-09-05 10:46:06.123+01', description: 'User last transaction date' }),
    (0, mongoose_1.Prop)({ type: Date }),
    __metadata("design:type", Date)
], Energy.prototype, "last_transaction_date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user' }),
    (0, mongoose_1.Prop)({ type: mongoose_2.Schema.Types.ObjectId, ref: "User", index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Energy.prototype, "user_id", void 0);
exports.Energy = Energy = __decorate([
    (0, mongoose_1.Schema)()
], Energy);
exports.EnergySchema = mongoose_1.SchemaFactory.createForClass(Energy);
//# sourceMappingURL=energy.model.js.map