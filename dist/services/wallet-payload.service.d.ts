export declare class WalletPayloadService {
    generatePayload(): string;
    private generateRandomBits;
    private getCurrentTimeInSeconds;
    private createExpirationTimeBuffer;
    private calculateHmacSignature;
    private combineBuffers;
    private convertBufferToHex;
}
