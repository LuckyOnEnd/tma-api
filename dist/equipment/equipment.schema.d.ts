import { Document } from 'mongoose';
export type EquipmentDocument = Equipment & Document;
export declare enum EQUIPMENT_CATEGORY {
    SWORDS = "SWORDS",
    SHIELD = "SHIELD",
    ARMOUR = "ARMOUR",
    AMULET = "AMULET",
    CONSUMABLES = "CONSUMABLES"
}
export declare enum BOOST_TYPE {
    EARNINGS = "EARNINGS",
    PROTECTION = "PROTECTION",
    PASSIVE_INCOME = "PASSIVE_INCOME",
    STAMINA = "STAMINA",
    RESTORATION = "RESTORATION",
    TEMPORARY_SHIELD = "TEMPORARY_SHIELD",
    HUNGER_RESET = "HUNGER_RESET"
}
export declare class Equipment extends Document {
    _id: string;
    category: EQUIPMENT_CATEGORY;
    title: string;
    attribute: string;
    price: number;
    level: number;
    boost: number;
    boost_type: string;
    price_resource: string;
    image_url: string;
}
export declare const EquipmentSchema: import("mongoose").Schema<Equipment, import("mongoose").Model<Equipment, any, any, any, Document<unknown, any, Equipment> & Equipment & Required<{
    _id: string;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Equipment, Document<unknown, {}, import("mongoose").FlatRecord<Equipment>> & import("mongoose").FlatRecord<Equipment> & Required<{
    _id: string;
}>>;
