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
exports.InviteSchema = exports.Invite = void 0;
const mongoose_1 = require("mongoose");
const mongoose_2 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
const user_model_1 = require("./user.model");
let Invite = class Invite {
};
exports.Invite = Invite;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '66c6713085d89fa569f35067', description: 'Unique Id' }),
    __metadata("design:type", String)
], Invite.prototype, "_id", void 0);
__decorate([
    (0, mongoose_2.Prop)({ type: mongoose_1.Schema.Types.ObjectId, ref: user_model_1.User.name }),
    __metadata("design:type", String)
], Invite.prototype, "referrer", void 0);
__decorate([
    (0, mongoose_2.Prop)({ type: mongoose_1.Schema.Types.ObjectId, ref: user_model_1.User.name }),
    __metadata("design:type", String)
], Invite.prototype, "referee", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2022-09-05 10:46:06.123+01', description: 'Date of the registration' }),
    (0, mongoose_2.Prop)({ default: Date.now }),
    __metadata("design:type", Date)
], Invite.prototype, "createdAt", void 0);
exports.Invite = Invite = __decorate([
    (0, mongoose_2.Schema)()
], Invite);
exports.InviteSchema = mongoose_2.SchemaFactory.createForClass(Invite);
//# sourceMappingURL=invite.model.js.map