import { ApiProperty } from '@nestjs/swagger';
import { SimpleUserDataResponse } from './simple-user-data.response';


export class FilterUserInvitesResponse {

  @ApiProperty({ type: [SimpleUserDataResponse], description: 'List of user documents' })
  readonly documents: SimpleUserDataResponse[];

  @ApiProperty({example: 2, description: 'Total user invites'})
  readonly count: number;

}