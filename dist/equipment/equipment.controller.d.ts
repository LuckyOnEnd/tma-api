import { EquipmentService } from './equipment.service';
import { SlotRequest } from '../models/request/slot.request';
import { UserEquipmentService } from './user-equipment.service';
export declare class EquipmentController {
    private readonly equipmentService;
    private readonly userEquipmentService;
    constructor(equipmentService: EquipmentService, userEquipmentService: UserEquipmentService);
    getGroupedEquipments(): Promise<any[]>;
    processBuyEquipment(req: any, id: string): Promise<import("../models/response/success.response").SuccessResponse>;
    getUserEquipments(req: any): Promise<import("./user-equipment.schema").UserEquipment[]>;
    setUserEquipmentSlot(req: any, id: string, data: SlotRequest): Promise<{
        success: boolean;
    }>;
}
