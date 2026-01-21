import { CheckProofPayload } from '../commons/types/wallet.type';
import { WalletPublicKeyHelperService } from './wallet-public-key-helper.service';
import { WalletMessageHashHelperService } from './wallet-message-hash-helper.service';
export declare class WalletProofService {
    private walletMessageHashHelperService;
    private walletPublicKeyHelperService;
    constructor(walletMessageHashHelperService: WalletMessageHashHelperService, walletPublicKeyHelperService: WalletPublicKeyHelperService);
    checkProof(data: CheckProofPayload): Promise<{
        success: boolean;
    }>;
    private validatePayloadLength;
    private validatePayloadSignature;
    private validatePayloadExpired;
    private isTonProofExpired;
    private validateDomain;
    private verifySignature;
}
