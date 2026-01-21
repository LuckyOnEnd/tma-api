"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExceptionsFilter = void 0;
const common_1 = require("@nestjs/common");
const fs = require("fs");
const util = require("util");
const process = require("node:process");
let ExceptionsFilter = class ExceptionsFilter {
    constructor() {
        this.logger = new common_1.Logger('Etena');
        this.appendFile = util.promisify(fs.appendFile);
    }
    async catch(exception, host) {
        const context = host.switchToHttp();
        const response = context.getResponse();
        const request = context.getRequest();
        let status = common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        let errorMessage = 'An unexpected error occurred';
        if (exception instanceof common_1.HttpException) {
            status = exception.getStatus();
            const errorResponse = exception.getResponse();
            errorMessage = errorResponse.error ?? exception.message;
        }
        else if (exception instanceof Error) {
            status = common_1.HttpStatus.INTERNAL_SERVER_ERROR;
            errorMessage = `Critical internal server error occurred! ${exception.message}`;
        }
        else {
            errorMessage = `Unhandled exception of type: ${typeof exception}`;
        }
        const errorResponse = this.getErrorResponse(status, errorMessage, request);
        const errorLog = this.getErrorLog(errorResponse, request, exception);
        if (process.env.NODE_ENV !== 'development')
            this.logger.error(errorLog);
        await this.writeErrorLogToFile(errorLog);
        response.status(status).json(errorResponse);
    }
    getErrorResponse(status, errorMessage, request) {
        return {
            statusCode: status,
            error: errorMessage,
            path: request.url,
            method: request.method,
            timeStamp: new Date(),
        };
    }
    getErrorLog(errorResponse, request, exception) {
        const { statusCode, error } = errorResponse;
        const { method, url, body, header } = request;
        const exceptionStack = exception instanceof Error ? exception.stack : String(exception);
        return `----------------------------------------------------------------------------------\n
        Response Code: ${statusCode} - Method: ${method} - URL: ${url}\n
        X-TG-Init-Data: ${request?.header('X-TG-Init-Data')} \n
        Body: ${JSON.stringify(body ?? {})} \n
        Timestamp: ${new Date().toISOString()}\n
        Error: ${error}\n
        ${exceptionStack ? `Stack: ${exceptionStack}` : ''}\n\n`;
    }
    async writeErrorLogToFile(errorLog) {
        try {
            this.logger.error(errorLog);
            await this.appendFile('error.log', errorLog, 'utf8');
        }
        catch (err) {
            this.logger.error(`Failed to write error log to file: ${err.message}`);
        }
    }
};
exports.ExceptionsFilter = ExceptionsFilter;
exports.ExceptionsFilter = ExceptionsFilter = __decorate([
    (0, common_1.Catch)()
], ExceptionsFilter);
//# sourceMappingURL=exceptions.filter.js.map