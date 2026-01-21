import { Injectable } from '@nestjs/common';
import { randomBytes, createHmac } from 'crypto';
import { PAYLOAD_TTL } from '../models/wallet.model';



@Injectable()
export class WalletPayloadService {

    generatePayload() {
        const randomBits = this.generateRandomBits();
        const currentTime = this.getCurrentTimeInSeconds();
        const expirationTime = this.createExpirationTimeBuffer(currentTime, PAYLOAD_TTL);
        const payload = this.combineBuffers(randomBits, expirationTime);

        const signature = this.calculateHmacSignature(payload, process.env.SHARED_WALLET_SECRET);
        const finalPayload = this.combineBuffers(payload, signature);

        return this.convertBufferToHex(finalPayload);
    }

    private generateRandomBits(length: number = 8) {
        return randomBytes(length);
    }

    private getCurrentTimeInSeconds() {
        return Math.floor(Date.now() / 1000);
    }

    private createExpirationTimeBuffer(currentTime: number, ttl: number) {
        const expirationTime = Buffer.alloc(8);
        expirationTime.writeBigUint64BE(BigInt(currentTime + ttl));
        return expirationTime;
    }

    private calculateHmacSignature(payload: Buffer, secret: string) {
        const hmac = createHmac("sha256", secret);
        hmac.update(payload);
        return hmac.digest();
    }

    private combineBuffers(...buffers: Buffer[]) {
        return Buffer.concat(buffers);
    }

    private convertBufferToHex(buffer: Buffer, start = 0, end = 32) {
        return buffer.subarray(start, end).toString("hex");
    }

}