import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import {
  appConfig,
  authConfig,
  databaseConfig,
  mailerConfig,
  redisConfig,
  storageConfig,
  swaggerConfig,
  throttleConfig,
  validate,
} from '@config/index';

import { LibModule } from '@lib/lib.module';
import { MainModule } from '@modules/main/main.module';
import { AppController } from './app.controller';

@Module({
  controllers: [AppController],
  imports: [
    // ----------------------------------------------------------------
    // Global Config Module — loads & validates env vars once at startup
    // ----------------------------------------------------------------
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      envFilePath: [`.env.${process.env.NODE_ENV ?? 'development'}`, '.env'],
      load: [
        appConfig,
        authConfig,
        databaseConfig,
        mailerConfig,
        redisConfig,
        storageConfig,
        swaggerConfig,
        throttleConfig,
      ],
      validate,
    }),

    // ----------------------------------------------------------------
    // Rate Limiting — applied globally via APP_GUARD
    // ----------------------------------------------------------------
    ThrottlerModule.forRootAsync({
      useFactory: () => [
        {
          ttl: parseInt(process.env.THROTTLE_TTL ?? '60000', 10),
          limit: parseInt(process.env.THROTTLE_LIMIT ?? '100', 10),
        },
      ],
    }),

    // ----------------------------------------------------------------
    // Library Modules (Global — available everywhere)
    // ----------------------------------------------------------------
    LibModule,

    // ----------------------------------------------------------------
    // Feature Modules (Business Logic)
    // ----------------------------------------------------------------
    MainModule,
  ],
})
export class AppModule {}
