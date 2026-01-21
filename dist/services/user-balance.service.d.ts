import { User, UserDocument } from '../models/user.model';
import { Model } from 'mongoose';
import { UserRepositoryService } from './user-repository.service';
export declare class UserBalanceService {
    private userRepository;
    private readonly userRepositoryService;
    constructor(userRepository: Model<UserDocument>, userRepositoryService: UserRepositoryService);
    changeUserBalance(_id: string, amount: number, field: 'balance' | 'crystals'): Promise<import("mongoose").Document<unknown, {}, UserDocument> & User & import("mongoose").Document<unknown, any, any> & Required<{
        _id: string;
    }>>;
    setUserBalance(user: UserDocument, amount: number): Promise<UserDocument>;
    private updateUserBalance;
    getUserBalance(_id: string): Promise<import("mongoose").FlattenMaps<UserDocument> & Required<{
        _id: string;
    }>>;
    private checkNegativeBalance;
}
