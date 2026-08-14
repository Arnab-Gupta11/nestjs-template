import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../../users/users.service';
import { CryptoUtil } from '../../../../common/utils/crypto.util';
import { AuthTokenProvider } from './auth-token.provider';
import { LoginDto } from '../dtos/login.dto';
import { AuthResponseDto } from '../dtos/auth-response.dto';
import { UserResponseDto } from '../../users/dtos/user-response.dto';

@Injectable()
export class AuthLoginProvider {
  constructor(
    private readonly usersService: UsersService,
    private readonly authTokenProvider: AuthTokenProvider,
  ) {}

  async login(dto: LoginDto): Promise<AuthResponseDto> {
    const user = await this.usersService.getUserByEmailForAuth(dto.email);
    
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await CryptoUtil.compare(dto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const accessToken = this.authTokenProvider.generateToken(user.id, user.role, user.email);
    const refreshToken = this.authTokenProvider.generateRefreshToken(user.id);
    
    return {
      accessToken,
      refreshToken,
      user: UserResponseDto.fromEntity(user),
    };
  }
}
