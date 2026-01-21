import { Module } from '@nestjs/common';
import { WalletController } from '../controllers/wallet.controller';
import { WalletsService } from '../services/wallet.service';
import { WalletPayloadService } from '../services/wallet-payload.service';
import { WalletProofService } from '../services/wallet-proof.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Wallet, WalletSchema } from '../models/wallet.model';
import { WalletMessageHashHelperService } from '../services/wallet-message-hash-helper.service';
import { WalletPublicKeyHelperService } from '../services/wallet-public-key-helper.service';
import { UserWallet, UserWalletSchema } from '../models/user-wallet.model';
import { UserWalletService } from '../services/user-wallet.service';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Wallet.name, schema: WalletSchema },
            { name: UserWallet.name, schema: UserWalletSchema }
        ])
    ],
    providers: [
        WalletsService,
        UserWalletService,
        WalletPayloadService,
        WalletProofService,
        WalletMessageHashHelperService,
        WalletPublicKeyHelperService
    ],
    controllers: [WalletController]
})
export class WalletModule {}