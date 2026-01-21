import { registerDecorator, ValidationOptions } from "class-validator";
import { ContainedEnumValues } from "../validators/contained-enum-values.validator";

export function  IsEnumsContained(
  value: any[],
  validationOptions?: ValidationOptions,
) {
    return function (object: any, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: value,
            validator: ContainedEnumValues,
        });
    };
}