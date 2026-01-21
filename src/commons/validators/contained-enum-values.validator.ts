import { ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator";
import { Injectable } from "@nestjs/common";

@ValidatorConstraint({ name: 'IsEnumsContained'})
@Injectable()
export class ContainedEnumValues implements ValidatorConstraintInterface {
    defaultMessage(validationArguments?: ValidationArguments): string {
        return "Incorrect enum value";
    }

    validate(value: any, validationArguments?: ValidationArguments): Promise<boolean> | boolean {
        if(value)
            return validationArguments.constraints?.includes(value)
        return true;
    }
}