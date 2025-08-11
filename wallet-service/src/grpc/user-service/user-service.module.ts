import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { UserService } from './user-service.service';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: 'USER_PACKAGE',
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: async (configService: ConfigService) => {
          const grpcUrl = await configService.get('grpc.user.url');
          const grpcPackage = await configService.get(
            'grpc.user.servicePackage',
          );
          console.log(grpcPackage, grpcUrl);
          return {
            transport: Transport.GRPC,
            options: {
              url: grpcUrl,
              package: grpcPackage,
              protoPath: join(__dirname, '../../protos/user.proto'),
              loader: {
                keepCase: true,
                longs: String,
                enums: String,
                defaults: true,
                oneofs: true,
              },
            },
          };
        },
      },
    ]),
  ],
  providers: [UserService],
  exports: [UserService],
})
export class UserServiceModule {}
