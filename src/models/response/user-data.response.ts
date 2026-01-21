import { ApiProperty } from '@nestjs/swagger';
import { CLAN_VALUE } from '../clan.model';
import { UserEnergyResponse } from './user-energy.response';


export class UserDataResponse {
    @ApiProperty({example: '66c6713085d89fa569f35067', description: 'Unique Id'})
    readonly _id: string;

    @ApiProperty({example: 410112634, description: 'Telegram user identifier'})
    readonly telegram_id: number;

    @ApiProperty({example: 'Adam', description: 'User first name'})
    readonly first_name: string;

    @ApiProperty({example: 'Adam', description: 'User last name'})
    readonly last_name: string;

    @ApiProperty({example: 'etena', description: 'Telegram username'})
    readonly username: string;

    @ApiProperty({example: 'en', description: 'Telegram app language code'})
    readonly language_code: string;

    @ApiProperty({example: CLAN_VALUE.FIRE, description: 'Clan value'})
    readonly clan_value: string;

    @ApiProperty({example: 100_000, description: 'User dust balance'})
    readonly balance: number;

    @ApiProperty({example: 100_000, description: 'User crystals balance'})
    readonly crystals: number;

    @ApiProperty({example: 410112634, description: 'Telegram referrer user id'})
    readonly referrer_id: number

    @ApiProperty({example: true, description: 'Indicates whether the user is a Telegram premium user'})
    readonly is_premium: boolean;

    @ApiProperty({example: '2022-09-05 10:46:06.123+01', description: 'Date of the registration'})
    readonly createdAt: Date;

    @ApiProperty({ description: 'User energy', type: UserEnergyResponse })
    readonly energy: UserEnergyResponse;

}