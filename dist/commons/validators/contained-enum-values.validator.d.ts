import { ValidationArguments, ValidatorConstraintInterface } from "class-validator";
export declare class ContainedEnumValues implements ValidatorConstraintInterface {
    defaultMessage(validationArguments?: ValidationArguments): string;
    validate(value: any, validationArguments?: ValidationArguments): Promise<boolean> | boolean;
}
