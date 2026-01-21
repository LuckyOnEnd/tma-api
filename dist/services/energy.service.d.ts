import { Model } from 'mongoose';
import { Energy, EnergyDocument } from '../models/energy.model';
import { DateHelperService } from './date-helper.service';
export declare class EnergyServices {
    private energyRepository;
    private dateHelperService;
    constructor(energyRepository: Model<EnergyDocument>, dateHelperService: DateHelperService);
    private create;
    updateEnergy(energy: EnergyDocument, amount: number): Promise<void>;
    getUserEnergy(user_id: string, isAdding?: boolean): Promise<{
        energy: import("mongoose").Document<unknown, {}, EnergyDocument> & Energy & import("mongoose").Document<unknown, any, any> & Required<{
            _id: string;
        }>;
        energyAmount: number;
    }>;
    private getOrCreteEnergyByUserId;
    private getCurrentUserEnergy;
    private getEnergyByUserId;
}
