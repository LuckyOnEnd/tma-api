import { TonProof } from '../commons/types/wallet.type';
import { Address } from '@ton/core';
export declare class WalletPublicKeyHelperService {
    getPublicKey(proof: TonProof, network: string, parsedAddress: Address): Promise<Buffer>;
    private extractPublicKeyFromStateInit;
    private getSupportedCodes;
}
