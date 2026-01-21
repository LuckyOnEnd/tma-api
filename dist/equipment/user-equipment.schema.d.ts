import { Document } from 'mongoose';
import { Equipment } from './equipment.schema';
export type UserEquipmentDocument = UserEquipment & Document;
export declare enum EQUIPMENT_SLOT {
    INVENTORY = "INVENTORY",
    BACKPACK = "BACKPACK",
    MAIN = "MAIN"
}
export declare class UserEquipment extends Document {
    _id: string;
    user_id: string;
    equipment_id: string;
    slot: string;
    equipment: Equipment;
}
export declare const UserEquipmentSchema: import("mongoose").Schema<UserEquipment, import("mongoose").Model<UserEquipment, any, any, any, Document<unknown, any, UserEquipment> & UserEquipment & Required<{
    _id: string;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, UserEquipment, Document<unknown, {}, import("mongoose").FlatRecord<UserEquipment>> & import("mongoose").FlatRecord<UserEquipment> & Required<{
    _id: string;
}>>;
