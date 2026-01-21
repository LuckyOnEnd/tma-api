import { ApiProperty } from '@nestjs/swagger';
import { EQUIPMENT_SLOT } from '../../equipment/user-equipment.schema';
import { IsNotEmpty } from 'class-validator';
import { IsEnumsContained } from '../../commons/decorators/is-enums-contained.decorator';

export class SlotRequest {
	@ApiProperty({
		example: EQUIPMENT_SLOT.INVENTORY,
		description:
			'Where item can be stored in an inventory slot, a backpack slot, or the primary slot for active use.',
	})
	@IsNotEmpty({ message: 'Field cannot be empty' })
	@IsEnumsContained(Object.values(EQUIPMENT_SLOT), { message: 'This enum value is not in EQUIPMENT_SLOT' })
	readonly slot: string;
}
