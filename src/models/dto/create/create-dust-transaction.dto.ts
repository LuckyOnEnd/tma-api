import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsNotEmpty } from 'class-validator';

export class CreateDustTransactionDto {
	@ApiProperty({ example: 100, description: 'Number of earned dust', maximum: 500 })
	@IsNotEmpty({ message: 'Field cannot be empty' })
	@IsInt({ message: 'The value must be an integer' })
	readonly amount: number;

	@ApiProperty({ example: 100, description: 'Number of clicks', minimum: 0, maximum: 500 })
	@IsNotEmpty({ message: 'Field cannot be empty' })
	@IsInt({ message: 'The value must be an integer' })
	readonly clicks?: number;

	@ApiProperty({ example: true, description: 'Is items from cache' })
	@IsBoolean({ message: 'the value must be a boolean' })
	readonly cached?: boolean;
}
