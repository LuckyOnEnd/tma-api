"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HelperService = void 0;
const common_1 = require("@nestjs/common");
let HelperService = class HelperService {
    getPaginationSkipParameter(limit, page) {
        const limitValue = isNaN(parseInt(limit)) || parseInt(limit) < 0 || parseInt(limit) > 50 ? 5 : parseInt(limit);
        const pageValue = isNaN(parseInt(page)) ? 0 : parseInt(page);
        return { skip: pageValue * limitValue, limitValue };
    }
    getAggregationFunctionResultObject(result) {
        return { documents: result[0].documents || [], count: result[0].totalCount[0]?.count || 0 };
    }
};
exports.HelperService = HelperService;
exports.HelperService = HelperService = __decorate([
    (0, common_1.Injectable)()
], HelperService);
//# sourceMappingURL=helper.service.js.map