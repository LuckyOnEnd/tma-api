import { User, UserDocument } from '../models/user.model';
import { FilterQuery, Model, ProjectionType } from 'mongoose';
export declare class UserRepositoryService {
    private userRepository;
    constructor(userRepository: Model<UserDocument>);
    findOne(query: FilterQuery<User>, select: ProjectionType<User>): Promise<import("mongoose").FlattenMaps<UserDocument> & Required<{
        _id: string;
    }>>;
}
