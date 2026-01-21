import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UserWallet, UserWalletDocument } from '../models/user-wallet.model';

@Injectable()
export class UserWalletService {

    constructor(@InjectModel(UserWallet.name) private userWalletRepository: Model<UserWalletDocument>) {}

    private async create(user_id: string, address: string) {
        return await this.userWalletRepository.create({user_id, address})
    }

    async processAddUserWallet(user_id: string, address: string) {
        const userAddress = await this.getUserWallet(user_id, address)
        if(userAddress) return userAddress;
        return await this.create(user_id, address)
    }

    private async getUserWallet(user_id: string, address: string) {
        return await this.userWalletRepository.findOne({user_id, address}, {_id: 1})
            .lean()
            .exec()
    }
}