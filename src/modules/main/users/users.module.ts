import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { UsersRepository } from './users.repository';
import { UserCreateProvider } from './providers/user-create.provider';
import { UserFindProvider } from './providers/user-find.provider';

@Module({
  controllers: [UsersController],
  providers: [
    UsersRepository,
    UserCreateProvider,
    UserFindProvider,
    UsersService,
  ],
  exports: [UsersService],
})
export class UsersModule {}
