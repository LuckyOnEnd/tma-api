import { ApiProperty } from '@nestjs/swagger';
import { CRYSTAL_TRANSACTION_TYPE } from '../../crystal-transaction.model';


export class CreateCrystalTransactionDto {

    @ApiProperty({ example: 100, description: 'Number of purchased crystals' })
    readonly amount: number;

    @ApiProperty({ example: CRYSTAL_TRANSACTION_TYPE.STARTS, description: 'Crystal transaction type' })
    readonly type: string;

    @ApiProperty({example: '66c6713085d89fa569f35067', description: 'Identifier of the associated telegram invoice'})
    readonly telegram_invoice_id: string;

    @ApiProperty({example: '66c6713085d89fa569f35067', description: 'Identifier of the associated user'})
    readonly user_id: string;

}