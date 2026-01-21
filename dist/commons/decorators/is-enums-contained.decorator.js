"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IsEnumsContained = IsEnumsContained;
const class_validator_1 = require("class-validator");
const contained_enum_values_validator_1 = require("../validators/contained-enum-values.validator");
function IsEnumsContained(value, validationOptions) {
    return function (object, propertyName) {
        (0, class_validator_1.registerDecorator)({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: value,
            validator: contained_enum_values_validator_1.ContainedEnumValues,
        });
    };
}
//# sourceMappingURL=is-enums-contained.decorator.js.map