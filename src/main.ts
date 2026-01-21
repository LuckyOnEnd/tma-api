import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as process from 'node:process';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { WinstonModule } from 'nest-winston';
import * as winston from 'winston';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	// const app = await NestFactory.create(AppModule, {
	//     logger: WinstonModule.createLogger({
	//         transports: [
	//             new winston.transports.Console({
	//                 format: winston.format.combine(
	//                   winston.format.timestamp(),
	//                   winston.format.json()
	//                 )
	//             }),
	//             new winston.transports.File({ filename: 'application.log', level: 'info })
	//         ]
	//     }),
	// });

	const config = new DocumentBuilder()
		.setTitle('Etena')
		.setDescription('REST Api Documentation')
		.addBearerAuth()
		.setVersion('1.0.0')
		.build();

	const document = SwaggerModule.createDocument(app, config);
	SwaggerModule.setup('/api/docs', app, document);

	app.enableCors({ origin: '*', credentials: true });
	// app.enableCors({origin: process.env.NODE_ENV === 'development' ? '*' : process.env.WEB_APP_URL, credentials: true})
	await app.listen(process.env.PORT);
}
bootstrap();
