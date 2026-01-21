import { Injectable } from '@nestjs/common';
// import { S3Client } from "@aws-sdk/client-s3";

@Injectable()
export class AWSService {
	// constructor() {
	// 	this.client = new S3Client({
	// 		region: process.env.AWS_S3_BUCKET_REGION,
	// 		credentials: {
	// 			accessKeyId: process.env.AWS_S3_ACCESS_KEY,
	// 			secretAccessKey: process.env.AWS_S3_SECRET_KEY,
	// 		},
	// 		requestHandler: new NodeHttpHandler({
	// 			httpAgent: new Agent({
	// 				keepAlive: true,
	// 				keepAliveMsecs: 15000,
	// 				maxSockets: parseInt(process.env.AWS_S3_MAX_SOCKET_CONNECTIONS),
	// 			}),
	// 			httpsAgent: new HttpsAgent({
	// 				keepAlive: true,
	// 				keepAliveMsecs: 15000,
	// 				maxSockets: parseInt(process.env.AWS_S3_MAX_SOCKET_CONNECTIONS),
	// 			}),
	// 			connectionTimeout: 3000,
	// 			requestTimeout: 3000,
	// 		}),
	// 		forcePathStyle: true,
	// 		maxAttempts: 5,
	// 	});
	// }
}
