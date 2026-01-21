import { ApiProperty } from '@nestjs/swagger';

export class PayloadResponse {

    @ApiProperty({ example: '5659b5ee8f50ee7900000000670955d1a2eb2b3d8e86203da35379bc004259d0', description: 'Payload response' })
    readonly payload: string;

}