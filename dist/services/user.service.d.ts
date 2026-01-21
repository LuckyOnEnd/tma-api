import { User, UserDocument } from '../models/user.model';
import { Model } from 'mongoose';
import { SetClanDto } from '../models/dto/set/set-clan.dto';
import { ClanService } from './clan.service';
import { EnergyServices } from './energy.service';
import { UserBalanceService } from './user-balance.service';
import { DustTransactionRepository } from '../dust-transaction/dust-transaction.repository';
export declare class UserService {
    private userRepository;
    private clanService;
    private energyServices;
    private userBalanceService;
    private readonly dustTransactionRepository;
    constructor(userRepository: Model<UserDocument>, clanService: ClanService, energyServices: EnergyServices, userBalanceService: UserBalanceService, dustTransactionRepository: DustTransactionRepository);
    processUserData(userData: any, startPayload?: string): Promise<User>;
    addInvites(_id: number, amount: number): Promise<{
        created: number;
    }>;
    setCurrentUserLevel(_id: number, amount: number): Promise<{
        success: boolean;
    }>;
    setCurrentUserDust(_id: number, amount: number): Promise<{
        success: boolean;
    }>;
    setCurrentUserCrystals(_id: number, amount: number): Promise<{
        success: boolean;
    }>;
    private setReferralAward;
    private validateReferrerUser;
    private create;
    getUserData(_id: string): Promise<{
        energy: {
            amount: number;
            last_transaction_date: Date;
        };
        _id: string;
        telegram_id: number;
        first_name: string;
        last_name: string;
        username: string;
        language_code: string;
        clan_value: string;
        balance: number;
        crystals: number;
        referrer_id: number;
        is_premium: boolean;
        createdAt: Date;
        total_earn: number;
        level: number;
        clan: string;
        dustTransactions: import("mongoose").FlattenMaps<import("../models/dust-transaction.model").DustTransaction>[];
        __v?: any;
        $assertPopulated: <Paths = {}>(path: string | string[], values?: Partial<Paths>) => Omit<UserDocument, keyof Paths> & Paths;
        $clearModifiedPaths: () => UserDocument;
        $clone: () => UserDocument;
        $createModifiedPathsSnapshot: () => import("mongoose").ModifiedPathsSnapshot;
        $getAllSubdocs: () => import("mongoose").Document[];
        $ignore: (path: string) => void;
        $isDefault: (path: string) => boolean;
        $isDeleted: (val?: boolean) => boolean;
        $getPopulatedDocs: () => import("mongoose").Document[];
        $inc: (path: string | string[], val?: number) => UserDocument;
        $isEmpty: (path: string) => boolean;
        $isValid: (path: string) => boolean;
        $locals: import("mongoose").FlattenMaps<Record<string, unknown>>;
        $markValid: (path: string) => void;
        $model: {
            <ModelType = Model<unknown, {}, {}, {}, import("mongoose").Document<unknown, {}, unknown> & Required<{
                _id: unknown;
            }>, any>>(name: string): ModelType;
            <ModelType = Model<any, {}, {}, {}, any, any>>(): ModelType;
        };
        $op: "save" | "validate" | "remove" | null;
        $restoreModifiedPathsSnapshot: (snapshot: import("mongoose").ModifiedPathsSnapshot) => UserDocument;
        $session: (session?: import("mongoose").ClientSession | null) => import("mongoose").ClientSession | null;
        $set: {
            (path: string | Record<string, any>, val: any, type: any, options?: import("mongoose").DocumentSetOptions): UserDocument;
            (path: string | Record<string, any>, val: any, options?: import("mongoose").DocumentSetOptions): UserDocument;
            (value: string | Record<string, any>): UserDocument;
        };
        $where: import("mongoose").FlattenMaps<Record<string, unknown>>;
        baseModelName?: string;
        collection: import("mongoose").Collection;
        db: import("mongoose").FlattenMaps<import("mongoose").Connection>;
        deleteOne: (options?: import("mongoose").QueryOptions) => any;
        depopulate: (path?: string | string[]) => UserDocument;
        directModifiedPaths: () => Array<string>;
        equals: (doc: import("mongoose").Document<unknown, any, any>) => boolean;
        errors?: import("mongoose").Error.ValidationError;
        get: {
            <T extends string | number | symbol>(path: T, type?: any, options?: any): any;
            (path: string, type?: any, options?: any): any;
        };
        getChanges: () => import("mongoose").UpdateQuery<UserDocument>;
        id?: any;
        increment: () => UserDocument;
        init: (obj: import("mongoose").AnyObject, opts?: import("mongoose").AnyObject) => UserDocument;
        invalidate: {
            <T extends string | number | symbol>(path: T, errorMsg: string | NativeError, value?: any, kind?: string): NativeError | null;
            (path: string, errorMsg: string | NativeError, value?: any, kind?: string): NativeError | null;
        };
        isDirectModified: {
            <T extends string | number | symbol>(path: T | T[]): boolean;
            (path: string | Array<string>): boolean;
        };
        isDirectSelected: {
            <T extends string | number | symbol>(path: T): boolean;
            (path: string): boolean;
        };
        isInit: {
            <T extends string | number | symbol>(path: T): boolean;
            (path: string): boolean;
        };
        isModified: {
            <T extends string | number | symbol>(path?: T | T[], options?: {
                ignoreAtomics?: boolean;
            } | null): boolean;
            (path?: string | Array<string>, options?: {
                ignoreAtomics?: boolean;
            } | null): boolean;
        };
        isNew: boolean;
        isSelected: {
            <T extends string | number | symbol>(path: T): boolean;
            (path: string): boolean;
        };
        markModified: {
            <T extends string | number | symbol>(path: T, scope?: any): void;
            (path: string, scope?: any): void;
        };
        model: {
            <ModelType = Model<unknown, {}, {}, {}, import("mongoose").Document<unknown, {}, unknown> & Required<{
                _id: unknown;
            }>, any>>(name: string): ModelType;
            <ModelType = Model<any, {}, {}, {}, any, any>>(): ModelType;
        };
        modifiedPaths: (options?: {
            includeChildren?: boolean;
        }) => Array<string>;
        overwrite: (obj: import("mongoose").AnyObject) => UserDocument;
        $parent: () => import("mongoose").Document | undefined;
        populate: {
            <Paths = {}>(path: string | import("mongoose").PopulateOptions | (string | import("mongoose").PopulateOptions)[]): Promise<import("mongoose").MergeType<UserDocument, Paths>>;
            <Paths = {}>(path: string, select?: string | import("mongoose").AnyObject, model?: Model<any>, match?: import("mongoose").AnyObject, options?: import("mongoose").PopulateOptions): Promise<import("mongoose").MergeType<UserDocument, Paths>>;
        };
        populated: (path: string) => any;
        replaceOne: (replacement?: import("mongoose").AnyObject, options?: import("mongoose").QueryOptions | null) => import("mongoose").Query<any, UserDocument, {}, UserDocument, "find", Record<string, never>>;
        save: (options?: import("mongoose").SaveOptions) => Promise<UserDocument>;
        schema: import("mongoose").FlattenMaps<import("mongoose").Schema<any, Model<any, any, any, any, any, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, {
            [x: string]: unknown;
        }, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
            [x: string]: unknown;
        }>> & import("mongoose").FlatRecord<{
            [x: string]: unknown;
        }> & Required<{
            _id: unknown;
        }>>>;
        set: {
            <T extends string | number | symbol>(path: T, val: any, type: any, options?: import("mongoose").DocumentSetOptions): UserDocument;
            (path: string | Record<string, any>, val: any, type: any, options?: import("mongoose").DocumentSetOptions): UserDocument;
            (path: string | Record<string, any>, val: any, options?: import("mongoose").DocumentSetOptions): UserDocument;
            (value: string | Record<string, any>): UserDocument;
        };
        toJSON: {
            <T = any>(options?: import("mongoose").ToObjectOptions & {
                flattenMaps?: true;
            }): import("mongoose").FlattenMaps<T>;
            <T = any>(options: import("mongoose").ToObjectOptions & {
                flattenMaps: false;
            }): T;
        };
        toObject: <T = any>(options?: import("mongoose").ToObjectOptions) => import("mongoose").Require_id<T>;
        unmarkModified: {
            <T extends string | number | symbol>(path: T): void;
            (path: string): void;
        };
        updateOne: (update?: import("mongoose").UpdateWithAggregationPipeline | import("mongoose").UpdateQuery<UserDocument>, options?: import("mongoose").QueryOptions | null) => import("mongoose").Query<any, UserDocument, {}, UserDocument, "find", Record<string, never>>;
        validate: {
            <T extends string | number | symbol>(pathsToValidate?: T | T[], options?: import("mongoose").AnyObject): Promise<void>;
            (pathsToValidate?: import("mongoose").pathsToValidate, options?: import("mongoose").AnyObject): Promise<void>;
            (options: {
                pathsToSkip?: import("mongoose").pathsToSkip;
            }): Promise<void>;
        };
        validateSync: {
            (options: {
                pathsToSkip?: import("mongoose").pathsToSkip;
                [k: string]: any;
            }): import("mongoose").Error.ValidationError | null;
            <T extends string | number | symbol>(pathsToValidate?: T | T[], options?: import("mongoose").AnyObject): import("mongoose").Error.ValidationError | null;
            (pathsToValidate?: import("mongoose").pathsToValidate, options?: import("mongoose").AnyObject): import("mongoose").Error.ValidationError | null;
        };
    }>;
    setUserClan(id: string, dto: SetClanDto): Promise<{
        success: boolean;
    }>;
    getUserById(_id: string): Promise<import("mongoose").FlattenMaps<UserDocument> & Required<{
        _id: string;
    }>>;
    private validateUserSetClan;
    private getAndValidateUserByTelegramId;
    private getUserByTelegramId;
    deleteUsers(): Promise<import("mongodb").DeleteResult>;
    testCreate(): Promise<import("mongoose").Document<unknown, {}, UserDocument> & User & import("mongoose").Document<unknown, any, any> & Required<{
        _id: string;
    }>>;
    deleteUserTest(_id: string): Promise<{
        success: boolean;
    }>;
}
