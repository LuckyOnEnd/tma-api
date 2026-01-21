import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Wallet, WALLET_CONNECTION_STATUS, WalletDocument } from '../models/wallet.model';
import { WalletProofService } from './wallet-proof.service';
import { WalletPayloadService } from './wallet-payload.service';
import { UserWalletService } from './user-wallet.service';

@Injectable()
export class WalletsService {

    constructor(
        @InjectModel(Wallet.name) private walletRepository: Model<WalletDocument>,
        private walletProofService: WalletProofService,
        private walletPayloadService: WalletPayloadService,
        private userWalletService: UserWalletService
    ) {}


    async getUserWallet(user_id: string) {
        const wallet = await this.walletRepository.findOne({user_id}, {_id: 1, connection_status: 1, address: 1})
          .lean()
          .exec()
        if(!wallet) throw new HttpException("User wallet not found", HttpStatus.BAD_REQUEST)
        return wallet
    }

    private async create(user_id: string, payload: string) {
        return await this.walletRepository.create({user_id, payload})
    }

    async processGeneratePayload(user_id: string) {
        const payloadHex = this.walletPayloadService.generatePayload()
        await this.deleteUserWallet(user_id)
        await this.create(user_id, payloadHex)
        return { payload: payloadHex }
    }

    async connect(user_id: string, data) {
        const wallet = await this.getUserWalletById(user_id)
        if(wallet.connection_status === WALLET_CONNECTION_STATUS.SUCCESS)
            throw new HttpException('Wallet is already connected', HttpStatus.NOT_FOUND)

        if(wallet.payload !== data.proof.payload) throw new HttpException("Invalid payload", HttpStatus.BAD_REQUEST)
        await this.walletProofService.checkProof(data)
        wallet.connection_status = WALLET_CONNECTION_STATUS.SUCCESS
        wallet.address = data.address
        await wallet.save()
        await this.userWalletService.processAddUserWallet(user_id, data.address)
        return { success: true }
    }

    async disconnect(user_id: string) {
        const result = await this.deleteUserWallet(user_id)
        return { success: result.deletedCount > 0 }
    }

    private async deleteUserWallet(user_id: string) {
        return await this.walletRepository.deleteOne({user_id}).lean().exec()
    }


    private async getUserWalletById(user_id: string) {
        const wallet = await this.walletRepository.findOne({user_id}, {connection_status: 1, payload: 1, address: 1}).exec()
        if(!wallet) throw new HttpException(`User wallet not found`, HttpStatus.BAD_REQUEST)
        return wallet;
    }

}