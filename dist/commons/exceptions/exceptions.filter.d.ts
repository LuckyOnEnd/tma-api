import { ArgumentsHost, ExceptionFilter } from '@nestjs/common';
export interface HttpExceptionResponse {
    statusCode: number;
    error: string;
}
export interface CustomHttpExceptionResponse extends HttpExceptionResponse {
    path: string;
    method: string;
    timeStamp: Date;
}
export declare class ExceptionsFilter implements ExceptionFilter {
    private readonly logger;
    private readonly appendFile;
    catch(exception: unknown, host: ArgumentsHost): Promise<void>;
    private getErrorResponse;
    private getErrorLog;
    private writeErrorLogToFile;
}
