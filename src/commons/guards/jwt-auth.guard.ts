import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtAuthGuard implements CanActivate{
    constructor(private jwtService: JwtService, private configService: ConfigService) {}

    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const req = context.switchToHttp().getRequest();
        try{
            const authHeader = req.headers.authorization;
            const bearer = authHeader.split(' ')[0];
            const token = authHeader.split(' ')[1];

            if(bearer !== 'Bearer' || !token) return false;

            req.user = this.jwtService.verify(token, { secret: process.env.SECRET_ACCESS_KEY ?? this.configService.get<string>('SECRET_ACCESS_KEY') });
            return true;

        }catch (error){
            throw new UnauthorizedException({message: 'User is not authorized'})
        }
    }


}
