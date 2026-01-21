import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CheckProofPayload, TonDomain, TonProof } from '../commons/types/wallet.type';
import { createHmac } from 'crypto';
import { Address } from "@ton/core";
import * as process from 'node:process';
import * as nacl from "tweetnacl";
import { WalletPublicKeyHelperService } from './wallet-public-key-helper.service';
import { WalletMessageHashHelperService } from './wallet-message-hash-helper.service';
import { PROOF_TTL } from '../models/wallet.model';


@Injectable()
export class WalletProofService {

    constructor(
        private walletMessageHashHelperService: WalletMessageHashHelperService,
        private walletPublicKeyHelperService: WalletPublicKeyHelperService
    ) {}

    async checkProof(data: CheckProofPayload) {
        const { proof, address, network } = CheckProofPayload.parse(data);
        const payload = Buffer.from(proof.payload, 'hex');

        this.validatePayloadLength(payload)
        this.validatePayloadSignature(payload)

        const now = Math.floor(Date.now() / 1000);
        this.validatePayloadExpired(payload, now)
        this.isTonProofExpired(proof, now)
        this.validateDomain(proof.domain)

        const parsedAddress = Address.parse(address);
        const fullMsgHash = await this.walletMessageHashHelperService.createFullMessageHash(proof, parsedAddress, network);
        const public_key = await this.walletPublicKeyHelperService.getPublicKey(proof, network, parsedAddress);

        this.verifySignature(fullMsgHash, proof.signature, public_key)

        return { success: true }
    }

    private validatePayloadLength(payload: Buffer) {
        if(payload.length !== 32) throw new HttpException('Invalid payload length', HttpStatus.BAD_REQUEST)
    }

    private validatePayloadSignature(payload: Buffer) {
        const mac = createHmac('sha256', process.env.SHARED_WALLET_SECRET);
        mac.update(payload.subarray(0, 16));
        const payloadSignatureBytes = mac.digest();
        if(!payload.subarray(16).equals(payloadSignatureBytes.subarray(0, 16)))
            throw new HttpException('Invalid payload signature', HttpStatus.BAD_REQUEST)
    }

    private validatePayloadExpired(payload: Buffer, now: number) {
        const expireBytes = payload.subarray(8, 16);
        const expireTime = expireBytes.readBigUint64BE();
        if(BigInt(now) > expireTime) throw new HttpException('Payload expired', HttpStatus.BAD_REQUEST)
    }

    private isTonProofExpired(proof: TonProof, now: number) {
        if(now > proof.timestamp + PROOF_TTL) throw new HttpException('Ton proof has been expired', HttpStatus.BAD_REQUEST)
    }

    private validateDomain(domain: TonDomain) {
        if(!domain) throw new HttpException('Domain is required', HttpStatus.BAD_REQUEST)
        if(domain.value !== process.env.PROOF_DOMAIN && domain.lengthBytes !== domain.value.length)
            throw new HttpException('Invalid domain', HttpStatus.BAD_REQUEST)
    }

    private verifySignature(fullMsgHash: Buffer, signature: string, pubkey: Buffer) {
        const proofSignatureBytes = Buffer.from(signature, 'base64');
        const t = nacl
        if(!nacl.sign.detached.verify(fullMsgHash, proofSignatureBytes, pubkey))
            throw new HttpException('Verification failed', HttpStatus.BAD_REQUEST)
    }



}