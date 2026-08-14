import { Injectable } from '@nestjs/common';
import { AuthLoginProvider } from './providers/auth-login.provider';
import { AuthRegisterProvider } from './providers/auth-register.provider';
import { AuthRefreshProvider } from './providers/auth-refresh.provider';
import { LoginDto } from './dtos/login.dto';
import { CreateUserDto } from '../users/dtos/create-user.dto';
import { RefreshTokenDto } from './dtos/refresh-token.dto';
import { AuthResponseDto } from './dtos/auth-response.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly authLoginProvider: AuthLoginProvider,
    private readonly authRegisterProvider: AuthRegisterProvider,
    private readonly authRefreshProvider: AuthRefreshProvider,
  ) {}

  async login(dto: LoginDto): Promise<AuthResponseDto> {
    return this.authLoginProvider.login(dto);
  }

  async register(dto: CreateUserDto): Promise<AuthResponseDto> {
    return this.authRegisterProvider.register(dto);
  }

  async refresh(dto: RefreshTokenDto): Promise<AuthResponseDto> {
    return this.authRefreshProvider.refresh(dto);
  }
}
