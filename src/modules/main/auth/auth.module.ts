import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AuthLoginProvider } from './providers/auth-login.provider';
import { AuthRegisterProvider } from './providers/auth-register.provider';
import { AuthRefreshProvider } from './providers/auth-refresh.provider';
import { AuthTokenProvider } from './providers/auth-token.provider';
import { JwtStrategy } from './strategies/jwt.strategy';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    UsersModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('jwt.secret', 'fallback-secret'),
        signOptions: {
          expiresIn: configService.get<string>('jwt.expiresIn', '1h') as any,
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthLoginProvider,
    AuthRegisterProvider,
    AuthRefreshProvider,
    AuthTokenProvider,
    JwtStrategy,
    AuthService,
  ],
  exports: [AuthService, JwtModule],
})
export class AuthModule {}
