import { Document } from 'mongoose';
export type ClanDocument = Clan & Document;
export declare enum CLAN_VALUE {
    FIRE = "FIRE",
    WATER = "WATER",
    ROCK = "ROCK",
    SPACE = "SPACE"
}
export declare class Clan {
    _id: string;
    value: string;
    text: string;
}
export declare const ClanSchema: import("mongoose").Schema<Clan, import("mongoose").Model<Clan, any, any, any, Document<unknown, any, Clan> & Clan & Required<{
    _id: string;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Clan, Document<unknown, {}, import("mongoose").FlatRecord<Clan>> & import("mongoose").FlatRecord<Clan> & Required<{
    _id: string;
}>>;
