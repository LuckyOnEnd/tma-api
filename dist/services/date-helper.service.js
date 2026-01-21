"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DateHelperService = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment");
let DateHelperService = class DateHelperService {
    addDateToStartDate(amount, unit) {
        return moment().add(amount, unit).toDate();
    }
    getTimeDiffFromNow(date, unit) {
        return moment().diff(date, unit);
    }
    getCurrentMonthStartAndEndDate() {
        const startDate = moment().startOf('month').toDate();
        const endDate = moment().endOf('month').toDate();
        return { startDate, endDate };
    }
};
exports.DateHelperService = DateHelperService;
exports.DateHelperService = DateHelperService = __decorate([
    (0, common_1.Injectable)()
], DateHelperService);
//# sourceMappingURL=date-helper.service.js.map