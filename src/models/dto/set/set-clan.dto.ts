import { IsEnumsContained } from '../../../commons/decorators/is-enums-contained.decorator';
import { IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { CLAN_VALUE } from '../../clan.model';

export class SetClanDto {
	@ApiProperty({ example: CLAN_VALUE.FIRE, enum: CLAN_VALUE, enumName: 'CLAN_VALUE', description: 'Clan value' })
	@IsNotEmpty({ message: 'Field cannot be empty' })
	@IsEnumsContained(Object.values(CLAN_VALUE), { message: 'This enum value is not in CLAN_VALUE' })
	readonly value: CLAN_VALUE;
}
