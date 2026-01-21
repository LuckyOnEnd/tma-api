import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { Request, Response } from 'express';
import * as fs from 'fs';
import * as util from 'util';
import * as process from 'node:process';

export interface HttpExceptionResponse {
	statusCode: number;
	error: string;
}

export interface CustomHttpExceptionResponse extends HttpExceptionResponse {
	path: string;
	method: string;
	timeStamp: Date;
}

@Catch()
export class ExceptionsFilter implements ExceptionFilter {
	private readonly logger = new Logger('Etena');
	private readonly appendFile = util.promisify(fs.appendFile);

	async catch(exception: unknown, host: ArgumentsHost) {
		const context = host.switchToHttp();
		const response = context.getResponse<Response>();
		const request = context.getRequest<Request>();

		let status: HttpStatus = HttpStatus.INTERNAL_SERVER_ERROR;
		let errorMessage = 'An unexpected error occurred';

		if (exception instanceof HttpException) {
			status = exception.getStatus();
			const errorResponse = exception.getResponse() as HttpExceptionResponse;
			errorMessage = errorResponse.error ?? exception.message;
		} else if (exception instanceof Error) {
			status = HttpStatus.INTERNAL_SERVER_ERROR;
			errorMessage = `Critical internal server error occurred! ${exception.message}`;
		} else {
			errorMessage = `Unhandled exception of type: ${typeof exception}`;
		}

		const errorResponse = this.getErrorResponse(status, errorMessage, request);
		const errorLog = this.getErrorLog(errorResponse, request, exception);

		if (process.env.NODE_ENV !== 'development') this.logger.error(errorLog);

		await this.writeErrorLogToFile(errorLog);
		response.status(status).json(errorResponse);
	}

	private getErrorResponse(status: HttpStatus, errorMessage: string, request: Request): CustomHttpExceptionResponse {
		return {
			statusCode: status,
			error: errorMessage,
			path: request.url,
			method: request.method,
			timeStamp: new Date(),
		};
	}

	private getErrorLog(errorResponse: CustomHttpExceptionResponse, request: Request, exception: unknown): string {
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

	private async writeErrorLogToFile(errorLog: string) {
		try {
			this.logger.error(errorLog);
			await this.appendFile('error.log', errorLog, 'utf8');
		} catch (err) {
			this.logger.error(`Failed to write error log to file: ${err.message}`);
		}
	}
}
