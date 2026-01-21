import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';
export declare class AmqpMessageService {
    private readonly amqpConnection;
    private readonly logger;
    constructor(amqpConnection: AmqpConnection);
    sendDelayedMessage(exchange: string, routingKey: string, message: any, delay: number): Promise<void>;
}
