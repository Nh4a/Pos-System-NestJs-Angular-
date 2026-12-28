import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import jwtConfig from '../configs/jwt.config.js';
import { IS_PUBLIC_KEY, REQUEST_USER_KEY } from '../constands/auth.constand.js';

@Injectable()
export class AccessTokenGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly reflector: Reflector,
    @Inject(jwtConfig.KEY)
    private readonly jwtConfIg: ConfigType<typeof jwtConfig>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    console.log('access token');
    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const token = this.getTokenFromRequestCookie(request);
    console.log('access token1');

    if (!token) {
      throw new UnauthorizedException('Unauthorized1');
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: this.jwtConfIg.secret,
      });

      request[REQUEST_USER_KEY] = payload;
    } catch (error) {
      console.log(4);

      console.log('Unauthorized2');
      throw new UnauthorizedException('Unauthorized2');
    }
    return true;
  }

  private getTokenFromRequestCookie(request: Request): string | undefined {
    const token = request.cookies['pos-token'];
    return typeof token === 'string' && token.length > 0 ? token : undefined;
  }
}
