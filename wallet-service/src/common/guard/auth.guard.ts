import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AUTH_ROUTE_KEY } from '../constants/request.constant';
import { JwtService } from '@nestjs/jwt';
import { DatabaseService } from 'src/database/database.service';
import { UserService } from 'src/grpc/user-service/user-service.service';

@Injectable()
/**
 * The AuthGuard class is responsible for protecting routes by checking if a request is
 * authorized to proceed based on the presence and validity of an authentication token.
 */
export class AuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private jwtService: JwtService,
    private userService: UserService,
  ) {}

  /**
   * Determines if a request can proceed based on route protection and authentication.
   *
   * @param {ExecutionContext} context - The execution context containing details about the request.
   * @returns {Promise<boolean>} - Returns a promise that resolves to true if the route is a health or public route or if the token is valid, otherwise throws an error.
   */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const isPublicRoute = this.reflector.getAllAndOverride<boolean>(
      AUTH_ROUTE_KEY,
      [context.getHandler(), context.getClass()],
    );
    console.log('isPublicRoute', isPublicRoute);
    // If the route is marked as public, allow access without authentication
    if (isPublicRoute === true) return true;

    const [_, token] = request.headers.authorization?.split(' ') ?? [];
    if (!token) {
      throw new UnauthorizedException('Token Required');
    }

    interface JwtPayload {
      id?: string;
      email?: string;
    }

    let payload: JwtPayload = {};

    if (!request.headers['x-user-id']) {
      console.log('No x-user-id header found, decoding JWT token');
      const decoded: any = this.jwtService.decode(token, { complete: true });
      console.log(decoded);
      const isExpired = decoded?.payload?.exp < Math.floor(Date.now() / 1000);

      if (isExpired) {
        throw new UnauthorizedException('Jwt Token expired');
      }
      payload = decoded?.payload || {};
    } else {
      payload = JSON.parse(request.headers['x-user-id']);
    }
    const id = payload?.id;
    const email = payload?.email;

    if (!id || !email) {
      throw new UnauthorizedException('Invalid token');
    }
    const response = await this.userService.validateUser({
      userId: id,
      userEmail: email,
    });

    if (!response) {
      throw new UnauthorizedException('User Not Found');
    }

    request.user = {
      id: response.payload?.userId,
      email: response.payload?.userEmail,
    };

    return true;
  }
}
