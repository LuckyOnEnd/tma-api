import { Global, Module } from '@nestjs/common';
import { HelperService } from '../services/helper.service';
import { config } from 'rxjs';
import { JwtModule } from '@nestjs/jwt';
import { DateHelperService } from '../services/date-helper.service';

@Global()
@Module({
	providers: [HelperService, DateHelperService],
	imports: [
		JwtModule.register({
			secret: process.env.SECRET_ACCESS_KEY || config['SECRET_ACCESS_KEY'],
		}),
	],
	exports: [HelperService, JwtModule, DateHelperService],
})
export class SystemGlobalModule {}
