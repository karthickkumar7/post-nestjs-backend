import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { TExtendedRequest, TJwtPayload } from 'src/types';

@Injectable()
export class AuthTokenGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request: TExtendedRequest = context.switchToHttp().getRequest();

    // check for jwt token
    const auth = request.headers['authorization'];

    if (!auth || typeof auth !== 'string') return false;

    const token = auth.split(' ')[1];
    try {
      // verify token
      const user: TJwtPayload = await this.jwtService.verifyAsync(token, {
        secret: this.configService.get('JWT_SECRET'),
      });
      request.user = user;
      return true;
    } catch (error) {
      return false;
    }
  }
}
