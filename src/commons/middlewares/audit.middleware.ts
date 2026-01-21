import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class AuditMiddleware implements NestMiddleware {
	private readonly logger = new Logger('AuditMiddleware');

	use(req: Request, res: Response, next: NextFunction) {
		// @ts-ignore
		let user = req?.header('Authorization');
		const url = req.baseUrl;
		if (url === '/auth/login') user = `Telegram user: ${req?.header('X-TG-Init-Data')} `;
		const action = `${req.method} ${url}`;
		this.logger.log(`User ${user} performed action: ${action}`);

		next();
	}
}
