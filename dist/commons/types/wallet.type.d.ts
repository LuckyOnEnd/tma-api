import { z } from 'zod';
export declare const GenerateTonProofPayload: z.ZodObject<{
    payload: z.ZodString;
}, "strip", z.ZodTypeAny, {
    payload?: string;
}, {
    payload?: string;
}>;
declare const TonDomain: z.ZodObject<{
    lengthBytes: z.ZodNumber;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value?: string;
    lengthBytes?: number;
}, {
    value?: string;
    lengthBytes?: number;
}>;
declare const TonProof: z.ZodObject<{
    domain: z.ZodObject<{
        lengthBytes: z.ZodNumber;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value?: string;
        lengthBytes?: number;
    }, {
        value?: string;
        lengthBytes?: number;
    }>;
    payload: z.ZodString;
    signature: z.ZodString;
    state_init: z.ZodString;
    timestamp: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    payload?: string;
    signature?: string;
    domain?: {
        value?: string;
        lengthBytes?: number;
    };
    state_init?: string;
    timestamp?: number;
}, {
    payload?: string;
    signature?: string;
    domain?: {
        value?: string;
        lengthBytes?: number;
    };
    state_init?: string;
    timestamp?: number;
}>;
declare const TonNetwork: z.ZodUnion<[z.ZodEffects<z.ZodLiteral<"-239">, "MAINNET", "-239">, z.ZodEffects<z.ZodLiteral<"-3">, "TESTNET", "-3">]>;
export declare const CheckProofPayload: z.ZodObject<{
    address: z.ZodString;
    network: z.ZodUnion<[z.ZodEffects<z.ZodLiteral<"-239">, "MAINNET", "-239">, z.ZodEffects<z.ZodLiteral<"-3">, "TESTNET", "-3">]>;
    proof: z.ZodObject<{
        domain: z.ZodObject<{
            lengthBytes: z.ZodNumber;
            value: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            value?: string;
            lengthBytes?: number;
        }, {
            value?: string;
            lengthBytes?: number;
        }>;
        payload: z.ZodString;
        signature: z.ZodString;
        state_init: z.ZodString;
        timestamp: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        payload?: string;
        signature?: string;
        domain?: {
            value?: string;
            lengthBytes?: number;
        };
        state_init?: string;
        timestamp?: number;
    }, {
        payload?: string;
        signature?: string;
        domain?: {
            value?: string;
            lengthBytes?: number;
        };
        state_init?: string;
        timestamp?: number;
    }>;
}, "strip", z.ZodTypeAny, {
    address?: string;
    network?: "MAINNET" | "TESTNET";
    proof?: {
        payload?: string;
        signature?: string;
        domain?: {
            value?: string;
            lengthBytes?: number;
        };
        state_init?: string;
        timestamp?: number;
    };
}, {
    address?: string;
    network?: "-239" | "-3";
    proof?: {
        payload?: string;
        signature?: string;
        domain?: {
            value?: string;
            lengthBytes?: number;
        };
        state_init?: string;
        timestamp?: number;
    };
}>;
export declare const CheckTonProofSuccess: z.ZodObject<{
    token: z.ZodString;
}, "strip", z.ZodTypeAny, {
    token?: string;
}, {
    token?: string;
}>;
export declare const CheckTonProofError: z.ZodObject<{
    error: z.ZodString;
}, "strip", z.ZodTypeAny, {
    error?: string;
}, {
    error?: string;
}>;
export declare const CheckTonProof: z.ZodUnion<[z.ZodObject<{
    token: z.ZodString;
}, "strip", z.ZodTypeAny, {
    token?: string;
}, {
    token?: string;
}>, z.ZodObject<{
    error: z.ZodString;
}, "strip", z.ZodTypeAny, {
    error?: string;
}, {
    error?: string;
}>]>;
export declare const WalletAddress: z.ZodObject<{
    address: z.ZodString;
}, "strip", z.ZodTypeAny, {
    address?: string;
}, {
    address?: string;
}>;
export type GenerateTonProofPayload = z.infer<typeof GenerateTonProofPayload>;
export type TonDomain = z.infer<typeof TonDomain>;
export type TonProof = z.infer<typeof TonProof>;
export type TonNetwork = z.infer<typeof TonNetwork>;
export type CheckProofPayload = z.infer<typeof CheckProofPayload>;
export type CheckTonProof = z.infer<typeof CheckTonProof>;
export type CheckTonProofSuccess = z.infer<typeof CheckTonProofSuccess>;
export type CheckTonProofError = z.infer<typeof CheckTonProofError>;
export type WalletAddress = z.infer<typeof WalletAddress>;
export {};
