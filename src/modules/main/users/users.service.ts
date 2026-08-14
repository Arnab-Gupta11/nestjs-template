import { Injectable } from '@nestjs/common';
import { UserCreateProvider } from './providers/user-create.provider';
import { UserFindProvider } from './providers/user-find.provider';
import { CreateUserDto } from './dtos/create-user.dto';
import { UserResponseDto } from './dtos/user-response.dto';
import { User } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(
    private readonly userCreateProvider: UserCreateProvider,
    private readonly userFindProvider: UserFindProvider,
  ) {}

  async createUser(dto: CreateUserDto): Promise<UserResponseDto> {
    return this.userCreateProvider.createUser(dto);
  }

  async getUserById(id: string): Promise<UserResponseDto> {
    return this.userFindProvider.findById(id);
  }

  async getUserByEmailForAuth(email: string): Promise<User | null> {
    return this.userFindProvider.findByEmailForAuth(email);
  }
}
