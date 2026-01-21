import { Injectable } from '@nestjs/common';
import { UserService } from './user.service';
import { JwtService } from '@nestjs/jwt';
import { User } from '../models/user.model';
import * as process from 'node:process';

@Injectable()
export class AuthService {
	constructor(
		private readonly userService: UserService,
		private readonly jwtService: JwtService,
	) {}

	async login(userData) {
		const user = await this.userService.processUserData(userData);
		return await this.generateUserToken(user);
	}

	async generateUserToken(user: User) {
		const payload = { _id: user._id, telegram_id: user.telegram_id };
		const access_token = await this.generateJwt(
			payload,
			process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'telegramdev' ? '150h' : '15m',
			process.env.SECRET_ACCESS_KEY,
		);
		return { access_token };
	}

	private async generateJwt(payload: any, expiresIn: string, secret: string) {
		return this.jwtService.sign(payload, {
			secret: secret,
			expiresIn: expiresIn,
		});
	}
}
