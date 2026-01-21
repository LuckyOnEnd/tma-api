import { FilterQuery, Model } from 'mongoose';
import { Equipment, EquipmentDocument } from './equipment.schema';
export declare class EquipmentRepository {
    private readonly equipmentModel;
    constructor(equipmentModel: Model<EquipmentDocument>);
    findOne(query: FilterQuery<Equipment>): Promise<import("mongoose").FlattenMaps<EquipmentDocument> & Required<{
        _id: string;
    }>>;
    insertMany(data: Partial<EquipmentDocument>[]): Promise<import("mongoose").MergeType<import("mongoose").Document<unknown, {}, EquipmentDocument> & Equipment & import("mongoose").Document<unknown, any, any> & Required<{
        _id: string;
    }>, Omit<Partial<EquipmentDocument>, "_id">>[]>;
    find(query: FilterQuery<Equipment>): Promise<(import("mongoose").Document<unknown, {}, EquipmentDocument> & Equipment & import("mongoose").Document<unknown, any, any> & Required<{
        _id: string;
    }>)[]>;
    getGroupedItems(): Promise<any[]>;
}
