"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditMiddleware = void 0;
const common_1 = require("@nestjs/common");
let AuditMiddleware = class AuditMiddleware {
    constructor() {
        this.logger = new common_1.Logger('AuditMiddleware');
    }
    use(req, res, next) {
        let user = req?.header('Authorization');
        const url = req.baseUrl;
        if (url === '/auth/login')
            user = `Telegram user: ${req?.header('X-TG-Init-Data')} `;
        const action = `${req.method} ${url}`;
        this.logger.log(`User ${user} performed action: ${action}`);
        next();
    }
};
exports.AuditMiddleware = AuditMiddleware;
exports.AuditMiddleware = AuditMiddleware = __decorate([
    (0, common_1.Injectable)()
], AuditMiddleware);
//# sourceMappingURL=audit.middleware.js.map