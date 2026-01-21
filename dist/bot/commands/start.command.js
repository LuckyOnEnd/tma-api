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
exports.StartCommand = void 0;
const nestjs_telegraf_1 = require("nestjs-telegraf");
const user_service_1 = require("../../services/user.service");
const bot_service_1 = require("../bot.service");
let StartCommand = class StartCommand {
    constructor(userService, botService) {
        this.userService = userService;
        this.botService = botService;
    }
    async start(ctx) {
        const startPayload = ctx.startPayload;
        const user = await this.userService.processUserData(ctx.message.from, startPayload);
        await this.botService.sendMessage(user, {
            text: 'Begin your journey',
            options: this.getStartCommandOptions(),
        });
    }
    getStartCommandOptions() {
        return {
            reply_markup: {
                inline_keyboard: [
                    [
                        {
                            text: 'Etena App',
                            web_app: {
                                url: process.env.WEB_APP_URL,
                            },
                        },
                    ],
                ],
            },
        };
    }
};
exports.StartCommand = StartCommand;
__decorate([
    (0, nestjs_telegraf_1.Start)(),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StartCommand.prototype, "start", null);
exports.StartCommand = StartCommand = __decorate([
    (0, nestjs_telegraf_1.Update)(),
    __metadata("design:paramtypes", [user_service_1.UserService,
        bot_service_1.BotService])
], StartCommand);
//# sourceMappingURL=start.command.js.map