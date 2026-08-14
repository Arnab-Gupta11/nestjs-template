/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../../users/users.service';
import { AuthTokenProvider } from './auth-token.provider';
import { RefreshTokenDto } from '../dtos/refresh-token.dto';
import { AuthResponseDto } from '../dtos/auth-response.dto';
import { UserResponseDto } from '../../users/dtos/user-response.dto';

@Injectable()
export class AuthRefreshProvider {
  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
    private readonly authTokenProvider: AuthTokenProvider,
  ) {}

  async refresh(dto: RefreshTokenDto): Promise<AuthResponseDto> {
    try {
      const payload = this.jwtService.verify(dto.refreshToken);
      const user = await this.usersService.getUserById(payload.sub);
      
      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      const accessToken = this.authTokenProvider.generateToken(user.id, user.role, user.email);
      const newRefreshToken = this.authTokenProvider.generateRefreshToken(user.id);

      return {
        accessToken,
        refreshToken: newRefreshToken,
        user,
      };
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }
}
