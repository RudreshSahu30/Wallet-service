import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import configs from './config';
import { AuthGuard } from './guard/auth.guard';
import { APP_GUARD } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { DatabaseService } from 'src/database/database.service';
import { UserService } from 'src/grpc/user-service/user-service.service';
import { UserServiceModule } from 'src/grpc/user-service/user-service.module';

@Module({
  imports: [
    /**
     * Global configuration module setup
     * Loads environment variables and configuration files
     */
    ConfigModule.forRoot({
      load: configs,
      isGlobal: true,
      cache: true,
      envFilePath: ['.env'],
      expandVariables: true,
    }),
    UserServiceModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard, // Assuming AuthGuard is defined in the same module
    },
    JwtService,
    DatabaseService,
  ],

  exports: [],
})
export class CommonModule {}
