import { Injectable } from '@nestjs/common';
import { TonProof } from '../commons/types/wallet.type';
import { Address } from '@ton/core';
import { createHash } from 'crypto';

@Injectable()
export class WalletMessageHashHelperService {

    async createFullMessageHash(proof: TonProof, parsedAddress: Address, network: string): Promise<Buffer> {
        const wc = this.createWorkChainBuffer(parsedAddress.workChain);
        const ts = this.createTimestampBuffer(proof.timestamp);
        const dl = this.createDomainLengthBuffer(proof.domain.value.length);
        const msg = this.createMessageBuffer(proof, parsedAddress, wc, ts, dl);
        const msgHash = createHash('sha256').update(msg).digest();

        return this.createFullTonConnectMessageHash(msgHash);
    }

    private createWorkChainBuffer(workChain: number): Buffer {
        const wc = Buffer.alloc(4);
        wc.writeInt32BE(workChain);
        return wc;
    }

    private createTimestampBuffer(timestamp: number): Buffer {
        const ts = Buffer.alloc(8);
        ts.writeBigUint64LE(BigInt(timestamp));
        return ts;
    }

    private createDomainLengthBuffer(domainLength: number): Buffer {
        const dl = Buffer.alloc(4);
        dl.writeUint32LE(domainLength);
        return dl;
    }

    private createMessageBuffer(proof: TonProof, parsedAddress: Address, wc: Buffer, ts: Buffer, dl: Buffer): Buffer {
        const tonProofPrefix = 'ton-proof-item-v2/';
        return Buffer.concat([
            Buffer.from(tonProofPrefix),
            wc,
            parsedAddress.hash,
            dl,
            Buffer.from(proof.domain.value),
            ts,
            Buffer.from(proof.payload),
        ]);
    }

    private createFullTonConnectMessageHash(msgHash: Buffer): Buffer {
        const tonConnectPrefix = 'ton-connect';
        const fullMsg = Buffer.concat([
            Buffer.from([0xff, 0xff]),
            Buffer.from(tonConnectPrefix),
            msgHash,
        ]);

        return createHash('sha256').update(fullMsg).digest();
    }
}