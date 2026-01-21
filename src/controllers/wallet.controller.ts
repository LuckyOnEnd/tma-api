import { Controller, Delete, Request, Post, Body, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { WalletsService } from '../services/wallet.service';
import { JwtAuth } from '../commons/decorators/jwt-auth.decorator';
import { PayloadResponse } from '../models/response/payload.response';
import { SuccessResponse } from '../models/response/success.response';
import { Wallet } from '../models/wallet.model';

@ApiTags('Wallet')
@Controller('wallet')
export class WalletController {

    constructor(private walletsService: WalletsService){}

    @Get('/')
    @ApiOperation({summary: 'Get user wallet'})
    @ApiResponse({ status: 200, type: Wallet })
    @JwtAuth()
    getUserWallet(@Request() req: any){
        return this.walletsService.getUserWallet(req?.user?._id)
    }

    @Post('/generate-payload')
    @ApiOperation({summary: 'Generate payload for proof wallet'})
    @ApiResponse({ status: 201, type: PayloadResponse })
    @JwtAuth()
    generatePayload(@Request() req: any){
        return this.walletsService.processGeneratePayload(req?.user?._id)
    }

    @Post('/connect')
    @ApiOperation({summary: 'Validate proof and connect wallet to user account'})
    @ApiResponse({ status: 201, type: SuccessResponse })
    @JwtAuth()
    connect(@Request() req: any, @Body() body: any){
        return this.walletsService.connect(req?.user?._id, body)
    }

    @Delete('/disconnect')
    @ApiOperation({summary: 'Disconnect wallet from user account'})
    @ApiResponse({ status: 201, type: SuccessResponse })
    @JwtAuth()
    disconnect(@Request() req: any){
      return this.walletsService.disconnect(req?.user?._id)
    }

}