interface RabbitDelaySubscribeOptions {
    exchange: string;
    routingKey: string;
    queue: string;
    exchangeType?: string;
    queueOptions?: Record<string, any>;
}
export declare function RabbitDelaySubscribe(options: RabbitDelaySubscribeOptions): <TFunction extends Function, Y>(target: object | TFunction, propertyKey?: string | symbol, descriptor?: TypedPropertyDescriptor<Y>) => void;
export {};
