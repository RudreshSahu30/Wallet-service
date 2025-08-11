import { Module } from '@nestjs/common';
import { WalletController } from './wallet.controller';
import { WalletService } from './wallet.service';
import { DatabaseService } from 'src/database/database.service';
import { UserService } from 'src/grpc/user-service/user-service.service';
import { UserServiceModule } from 'src/grpc/user-service/user-service.module';

@Module({
  imports: [UserServiceModule],
  controllers: [WalletController],
  providers: [WalletService, DatabaseService],
})
export class WalletModule {}
