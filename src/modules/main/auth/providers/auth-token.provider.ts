/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthTokenProvider {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  generateToken(userId: string, role: string, email: string): string {
    const payload = { sub: userId, role, email };
    return this.jwtService.sign(payload);
  }

  generateRefreshToken(userId: string): string {
    const payload = { sub: userId };
    const expiresIn = this.configService.get<string>('jwt.refreshExpiresIn', '7d');
    return this.jwtService.sign(payload, { expiresIn: expiresIn as any });
  }
}
