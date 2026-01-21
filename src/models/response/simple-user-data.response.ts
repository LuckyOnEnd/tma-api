import { ApiProperty } from '@nestjs/swagger';


export class SimpleUserDataResponse {
    @ApiProperty({ example: '66fea2032ded0add63e36fc5', description: 'Unique user identifier' })
    readonly _id: string;

    @ApiProperty({ example: 'Adam', description: 'Telegram username of the user', required: false })
    readonly username?: string;

    @ApiProperty({ example: true, description: 'Indicates whether the user is a Telegram premium user', required: false })
    readonly is_premium?: boolean;
}