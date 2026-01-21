import { OnModuleInit } from '@nestjs/common';
import { EquipmentRepository } from './equipment.repository';
import { SuccessResponse } from '../models/response/success.response';
import { UserEquipmentService } from './user-equipment.service';
import { UserBalanceService } from '../services/user-balance.service';
import { UserService } from '../services/user.service';
import { SlotRequest } from '../models/request/slot.request';
export declare class EquipmentService implements OnModuleInit {
    private readonly equipmentRepository;
    private readonly userEquipmentService;
    private readonly userBalanceService;
    private readonly userService;
    constructor(equipmentRepository: EquipmentRepository, userEquipmentService: UserEquipmentService, userBalanceService: UserBalanceService, userService: UserService);
    processBuyEquipment(user_id: string, _id: string): Promise<SuccessResponse>;
    getGroupedEquipments(): Promise<any[]>;
    getEquipmentById(_id: string): Promise<import("mongoose").FlattenMaps<import("./equipment.schema").EquipmentDocument> & Required<{
        _id: string;
    }>>;
    private validateBuyEquipment;
    setUserEquipmentSlot(user_id: string, _id: string, data: SlotRequest): Promise<{
        success: boolean;
    }>;
    private validateSetUserEquipmentSlot;
    private validateUserLevel;
    private seed;
    onModuleInit(): Promise<void>;
}
