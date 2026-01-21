import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { createHmac } from 'crypto';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TelegramAuthGuard implements CanActivate {

    constructor(private configService: ConfigService) {}

    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const req = context.switchToHttp().getRequest();
        const authHeader = req?.header('X-TG-Init-Data');
        if(!authHeader) throw new UnauthorizedException({message: 'Missing required authorization fields'})

        const tgInitData: any =  JSON.parse(authHeader);
        if(!tgInitData || !tgInitData?.hash)
            throw new UnauthorizedException({message: 'Missing required authorization fields'})
        if(this.configService.get("NODE_ENV") !== 'development' && !this.checkTelegramIdentity(tgInitData))
            throw new UnauthorizedException({message: 'User is not authorized'})

        req.tgData = { ...tgInitData, user: JSON.parse(tgInitData.user) };
        return true
    }

    private checkTelegramIdentity(data) {
        try {
            const receivedHash = data.hash;
            const dataCheckString = this.getSortedCheckSum(data)
            const secretKey = this.createSecretKey()
            const calculatedHash = this.getCheckSumHash(secretKey, dataCheckString)
            return calculatedHash === receivedHash;
        }catch (err) {
            throw new UnauthorizedException({message: 'Wrong TelegramIdentity'})
        }
    }

    private getSortedCheckSum(data) {
        return Object.keys(data)
          .filter(key => key !== 'hash')
          .sort()
          .map(key => `${key}=${data[key]}`)
          .join('\n');
    }

    private createSecretKey() {
        return createHmac('sha256', 'WebAppData')
          .update(this.configService.get<string>('BOT_TOKEN'))
          .digest();
    }

    private getCheckSumHash(secretKey: Buffer, dataCheckString: string) {
        return createHmac('sha256', secretKey)
          .update(dataCheckString)
          .digest('hex');
    }

}