import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AppLoggerModule } from './logger/logger.module';
import { RedisModule } from './redis/redis.module';
import { MailerModule } from './mailer/mailer.module';
import { StorageModule } from './storage/storage.module';

@Module({
  imports: [
    PrismaModule,
    AppLoggerModule,
    RedisModule,
    MailerModule,
    StorageModule,
  ],
  exports: [
    PrismaModule,
    AppLoggerModule,
    RedisModule,
    MailerModule,
    StorageModule,
  ],
})
export class LibModule {}
