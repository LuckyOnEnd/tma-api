import { UserEquipmentRepository } from './user-equipment.repository';
import { EQUIPMENT_SLOT, UserEquipment } from './user-equipment.schema';
import { SlotRequest } from '../models/request/slot.request';
import { EQUIPMENT_CATEGORY } from './equipment.schema';
export declare class UserEquipmentService {
    private readonly userEquipmentRepository;
    constructor(userEquipmentRepository: UserEquipmentRepository);
    getUserEquipments(_id: string): Promise<UserEquipment[]>;
    createUserEquipment(user_id: string, equipment_id: string): Promise<import("mongoose").Document<unknown, {}, import("./user-equipment.schema").UserEquipmentDocument> & UserEquipment & import("mongoose").Document<unknown, any, any> & Required<{
        _id: string;
    }>>;
    getUserEquipmentById(user_id: string, equipment_id: string): Promise<import("mongoose").FlattenMaps<import("./user-equipment.schema").UserEquipmentDocument> & Required<{
        _id: string;
    }>>;
    getUserEquipment(user_id: string, _id: string): Promise<import("mongoose").FlattenMaps<import("./user-equipment.schema").UserEquipmentDocument> & Required<{
        _id: string;
    }>>;
    updateEquipmentSlot(_id: string, data: SlotRequest): Promise<import("mongoose").UpdateWriteOpResult>;
    updateOldUserEquipmentByCategory(user_id: string, category: EQUIPMENT_CATEGORY, slot: EQUIPMENT_SLOT): Promise<import("mongoose").UpdateWriteOpResult>;
}
