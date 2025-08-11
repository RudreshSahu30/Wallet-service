import {
  Controller,
  Get,
  Post,
  Param,
  Patch,
  Body,
  HttpStatus,
} from '@nestjs/common';
import { WalletService } from './wallet.service';
import { AuthUser } from 'src/common/decorators/auth.decorator';
import { IAuthUserPayload } from 'src/common/interface/request.interfacce';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SwaggerResponse } from 'src/interface/response.interface';
import {
  PayViaWalletRequestDto,
  WalletDto,
  WalletResponseDto,
} from './dto/wallet.dto';

@Controller('wallet')
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @Post(':userId')
  createWallet(@Param('userId') userId: string) {
    return this.walletService.createWallet(userId);
  }

  @Get(':userId')
  getWallet(@Param('userId') userId: string) {
    return this.walletService.getWallet(userId);
  }

  @Patch('add-balance')
  addBalance(
    @AuthUser() authUserPayload: IAuthUserPayload,
    @Body() body: WalletDto,
  ) {
    return this.walletService.addBalance(authUserPayload.id, body);
  }

  @Patch('pay-via-wallet')
  @ApiOperation({ summary: 'Pay via wallet Amount' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Pay via wallet successfully',
    type: SwaggerResponse(WalletResponseDto),
  })
  async payViaWallet(
    @AuthUser() authUserPayload: IAuthUserPayload,
    @Body() body: PayViaWalletRequestDto,
  ) {
    return this.walletService.payViaWallet(authUserPayload, body);
  }
}
