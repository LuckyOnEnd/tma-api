import { ApiProperty } from '@nestjs/swagger';

export class CreateUserRewardDto {
	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'User Id' })
	readonly user_id: string;

	@ApiProperty({ example: '66c6713085d89fa569f35067', description: 'Reward Id' })
	readonly reward_id: string;

	readonly finished_date?: Date;
}
