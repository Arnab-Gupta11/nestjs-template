import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

/**
 * PrismaModule is marked @Global() so that PrismaService is available
 * throughout the entire application without needing to import this module
 * in every feature module.
 *
 * Import once in AppModule — available everywhere.
 */
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
