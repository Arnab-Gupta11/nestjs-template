import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersRepository } from '../users.repository';
import { UserResponseDto } from '../dtos/user-response.dto';
import { User } from '@prisma/client';

@Injectable()
export class UserFindProvider {
  constructor(private usersRepository: UsersRepository) {}

  async findById(id: string): Promise<UserResponseDto> {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return UserResponseDto.fromEntity(user);
  }

  // Used internally (e.g. by Auth Module) where we actually need the password field
  async findByEmailForAuth(email: string): Promise<User | null> {
    return this.usersRepository.findByEmail(email);
  }
}
