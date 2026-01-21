import { UserEnergyResponse } from './user-energy.response';
export declare class UserDataResponse {
    readonly _id: string;
    readonly telegram_id: number;
    readonly first_name: string;
    readonly last_name: string;
    readonly username: string;
    readonly language_code: string;
    readonly clan_value: string;
    readonly balance: number;
    readonly crystals: number;
    readonly referrer_id: number;
    readonly is_premium: boolean;
    readonly createdAt: Date;
    readonly energy: UserEnergyResponse;
}
