import { ApiProperty } from "@nestjs/swagger";

export class CodeResponse {
    @ApiProperty({example: "HK7K02Lk", description: 'Response code data'})
    readonly code: string;
}