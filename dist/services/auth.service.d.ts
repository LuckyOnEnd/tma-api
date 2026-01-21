import { UserService } from './user.service';
import { JwtService } from '@nestjs/jwt';
import { User } from '../models/user.model';
export declare class AuthService {
    private readonly userService;
    private readonly jwtService;
    constructor(userService: UserService, jwtService: JwtService);
    login(userData: any): Promise<{
        access_token: string;
    }>;
    generateUserToken(user: User): Promise<{
        access_token: string;
    }>;
    private generateJwt;
}
