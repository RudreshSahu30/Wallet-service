import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import {
  GetUserDetailsRequest,
  GetUserDetailsResponse,
  UserServiceClient,
  ValidateUserRequest,
  ValidateUserResponse,
} from 'src/generated/user';

/**
 * Service responsible for interacting with the Actions gRPC service
 * Provides methods to check and perform various actions in the system
 */
@Injectable()
export class UserService implements OnModuleInit {
  private readonly logger = new Logger(UserService.name);
  private userServiceClient: UserServiceClient;

  constructor(@Inject('USER_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.userServiceClient =
      this.client.getService<UserServiceClient>('UserService');
  }

  async validateUser(
    data: ValidateUserRequest,
  ): Promise<ValidateUserResponse | null> {
    try {
      console.log(data);
      const response = await firstValueFrom(
        this.userServiceClient.validateUser(data),
      );

      return response.success ? response : null;
    } catch (error) {
      this.logger.error(
        `Failed to validate user: ${error.message}`,
        error.stack,
      );
      return null;
    }
  }

  async getUserDetails(
    data: GetUserDetailsRequest,
  ): Promise<GetUserDetailsResponse | null> {
    try {
      const response = await firstValueFrom(
        this.userServiceClient.getUserDetails(data),
      );

      return response.success ? response : null;
    } catch (error) {
      this.logger.error(
        `Failed to get user details: ${error.message}`,
        error.stack,
      );
      return null;
    }
  }
}
