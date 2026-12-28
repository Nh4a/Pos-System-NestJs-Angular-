import { forwardRef, Module } from '@nestjs/common';
import { AuthService } from './providers/auth.service.js';
import { BycryptProvider } from './providers/bycrypt.provider.js';
import { HashingProvider } from './providers/hashing.provider.js';
import { GenerateTokenProvider } from './providers/generate-token.provider.js';
import { AuthController } from './auth.controller.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';
import type { ConfigType } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import jwtConfig from './configs/jwt.config.js';
import { UsersModule } from '../users/users.module.js';
import { AccessTokenGuard } from './guards/access-token.guard.js';

@Module({
  controllers: [AuthController],
  providers: [
    AccessTokenGuard,
    {
      provide: APP_GUARD,
      useExisting: AccessTokenGuard,
    },
    AuthService,
    {
      provide: HashingProvider,
      useClass: BycryptProvider,
    },
    GenerateTokenProvider,
  ],
  exports: [HashingProvider],
  imports: [
    ConfigModule.forFeature(jwtConfig),
    JwtModule.registerAsync({
      imports: [ConfigModule.forFeature(jwtConfig)],
      inject: [jwtConfig.KEY],
      useFactory: (jwtConfiguration: ConfigType<typeof jwtConfig>) => ({
        secret: jwtConfiguration.secret,
        signOptions: { expiresIn: jwtConfiguration.ttl },
      }),
    }),
    forwardRef(() => UsersModule),
  ],
})
export class AuthModule {}
