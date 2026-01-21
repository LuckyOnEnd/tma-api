import { DynamicModule } from '@nestjs/common';
export declare class RedisModule {
    static forRoot({ module, global, useFactory, inject }: {
        module: any;
        global?: boolean;
        useFactory: any;
        inject: any;
    }): DynamicModule;
}
