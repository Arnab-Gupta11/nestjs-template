import { Injectable } from '@nestjs/common';
import { UsersService } from '../../users/users.service';
import { CreateUserDto } from '../../users/dtos/create-user.dto';
import { AuthTokenProvider } from './auth-token.provider';
import { AuthResponseDto } from '../dtos/auth-response.dto';

@Injectable()
export class AuthRegisterProvider {
  constructor(
    private readonly usersService: UsersService,
    private readonly authTokenProvider: AuthTokenProvider,
  ) {}

  async register(dto: CreateUserDto): Promise<AuthResponseDto> {
    const user = await this.usersService.createUser(dto);
    const accessToken = this.authTokenProvider.generateToken(user.id, user.role, user.email);
    const refreshToken = this.authTokenProvider.generateRefreshToken(user.id);
    
    return {
      accessToken,
      refreshToken,
      user,
    };
  }
}
