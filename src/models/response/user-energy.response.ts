import { ApiProperty } from '@nestjs/swagger';
import { MAX_ENERGY_AMOUNT } from '../energy.model';


export class UserEnergyResponse {

    @ApiProperty({example: 100, description: 'User current energy', default: MAX_ENERGY_AMOUNT})
    readonly amount: number;

    @ApiProperty({example: '2022-09-05 10:46:06.123+01', description: 'User last transaction date'})
    readonly last_transaction_date: string;

}