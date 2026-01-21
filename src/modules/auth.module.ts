import { Module } from '@nestjs/common';
import { AuthController } from '../controllers/auth.controller';
import { AuthService } from '../services/auth.service';
import { UserModule } from './user.module';

@Module({
    providers: [AuthService],
    controllers: [AuthController],
    imports: [UserModule]
})
export class AuthModule {}