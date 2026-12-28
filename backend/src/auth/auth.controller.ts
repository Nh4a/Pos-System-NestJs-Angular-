import {
  Body,
  Controller,
  Get,
  HttpCode,
  Inject,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import { SigninDto } from './dtos/sigin.dto.js';
import { AuthService } from './providers/auth.service.js';
import type { Response } from 'express';
import type { ConfigType } from '@nestjs/config';
import jwtConfig from './configs/jwt.config.js';
import { IsPublic } from './decorators/is-public/is-public.decorator.js';
import { REQUEST_USER_KEY } from './constands/auth.constand.js';

@Controller('api/auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    @Inject(jwtConfig.KEY)
    private jwtConfigur: ConfigType<typeof jwtConfig>,
  ) {}

  @Post('sign-in')
  @IsPublic
  @HttpCode(200)
  public async signIn(
    @Body() signDto: SigninDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { token, user } = await this.authService.signIn(signDto);
    res.cookie('pos-token', token, {
      httpOnly: true,
      maxAge: this.jwtConfigur.ttl,
      secure: false,
      sameSite: 'lax',
      path: '/',
    });
    return user;
  }

  @Get('me')
  public async getMe(@Req() req: Request) {
    const email = (req as any)?.[REQUEST_USER_KEY].email;
    console.log(
      '(req as any)?.[REQUEST_USER_KEY].email',
      (req as any)?.[REQUEST_USER_KEY].email,
    );
    return this.authService.getMe(email);
  }
}
