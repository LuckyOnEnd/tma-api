import { ApiProperty } from '@nestjs/swagger';

export class CreateUserEntityDto {

    @ApiProperty({example: '410112634', description: 'Telegram id'})
    readonly id: string;

    @ApiProperty({example: 'Adam', description: 'User first name'})
    readonly first_name: string;

    @ApiProperty({example: 'Adam', description: 'User last name'})
    readonly last_name: string;

    @ApiProperty({example: 'etena', description: 'Telegram username'})
    readonly username: string;

    @ApiProperty({example: 'en', description: 'Telegram device language'})
    readonly language_code?: string;

    @ApiProperty({example: '410112634', description: 'Telegram referrer user id'})
    readonly referrer_id?: string

    @ApiProperty({example: true, description: 'Is telegram premium user'})
    readonly is_premium?: string;

}