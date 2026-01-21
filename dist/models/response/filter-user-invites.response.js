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
exports.FilterUserInvitesResponse = void 0;
const swagger_1 = require("@nestjs/swagger");
const simple_user_data_response_1 = require("./simple-user-data.response");
class FilterUserInvitesResponse {
}
exports.FilterUserInvitesResponse = FilterUserInvitesResponse;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [simple_user_data_response_1.SimpleUserDataResponse], description: 'List of user documents' }),
    __metadata("design:type", Array)
], FilterUserInvitesResponse.prototype, "documents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2, description: 'Total user invites' }),
    __metadata("design:type", Number)
], FilterUserInvitesResponse.prototype, "count", void 0);
//# sourceMappingURL=filter-user-invites.response.js.map