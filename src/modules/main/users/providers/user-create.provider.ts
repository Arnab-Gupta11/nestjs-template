import { Injectable, ConflictException } from '@nestjs/common';
import { UsersRepository } from '../users.repository';
import { CreateUserDto } from '../dtos/create-user.dto';
import { CryptoUtil } from '../../../../common/utils/crypto.util';
import { UserResponseDto } from '../dtos/user-response.dto';

@Injectable()
export class UserCreateProvider {
  constructor(private usersRepository: UsersRepository) {}

  async createUser(dto: CreateUserDto): Promise<UserResponseDto> {
    // Check if user with same email exists
    const existingUser = await this.usersRepository.findByEmail(dto.email);
    if (existingUser) {
      throw new ConflictException('Email already in use');
    }

    // Hash the password
    const hashedPassword = await CryptoUtil.hash(dto.password);

    // Create user in DB
    const user = await this.usersRepository.create({
      ...dto,
      password: hashedPassword,
    });

    return UserResponseDto.fromEntity(user);
  }
}
