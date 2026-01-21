import { PipeTransform, Injectable, BadRequestException, HttpException, HttpStatus } from '@nestjs/common';
import { Types } from 'mongoose';

@Injectable()
export class ParseObjectIdPipe implements PipeTransform<string> {
    transform(value: string): string {
        if (!Types.ObjectId.isValid(value)) {
            throw new HttpException({message: `Invalid ObjectId: ${value}`}, HttpStatus.BAD_REQUEST);
        }
        return value;
    }
}