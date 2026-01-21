import { TonProof } from '../commons/types/wallet.type';
import { Address } from '@ton/core';
export declare class WalletMessageHashHelperService {
    createFullMessageHash(proof: TonProof, parsedAddress: Address, network: string): Promise<Buffer>;
    private createWorkChainBuffer;
    private createTimestampBuffer;
    private createDomainLengthBuffer;
    private createMessageBuffer;
    private createFullTonConnectMessageHash;
}
