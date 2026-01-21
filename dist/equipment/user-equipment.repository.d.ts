import { FilterQuery, Model, UpdateQuery } from 'mongoose';
import { UserEquipment, UserEquipmentDocument } from './user-equipment.schema';
import { EQUIPMENT_CATEGORY } from './equipment.schema';
export declare class UserEquipmentRepository {
    private readonly userEquipmentModel;
    constructor(userEquipmentModel: Model<UserEquipmentDocument>);
    find(query: FilterQuery<UserEquipment>): Promise<(import("mongoose").FlattenMaps<UserEquipmentDocument> & Required<{
        _id: string;
    }>)[]>;
    findOne(query: FilterQuery<UserEquipment>): Promise<import("mongoose").FlattenMaps<UserEquipmentDocument> & Required<{
        _id: string;
    }>>;
    create(data: Partial<UserEquipment>): Promise<import("mongoose").Document<unknown, {}, UserEquipmentDocument> & UserEquipment & import("mongoose").Document<unknown, any, any> & Required<{
        _id: string;
    }>>;
    updateOne(query: FilterQuery<UserEquipment>, update: UpdateQuery<UserEquipment>): Promise<import("mongoose").UpdateWriteOpResult>;
    updateMany(query: FilterQuery<UserEquipment>, update: UpdateQuery<UserEquipment>): Promise<import("mongoose").UpdateWriteOpResult>;
    findWithEquipment(user_id: string, category: EQUIPMENT_CATEGORY): Promise<(import("mongoose").FlattenMaps<UserEquipmentDocument> & Required<{
        _id: string;
    }>)[]>;
}
