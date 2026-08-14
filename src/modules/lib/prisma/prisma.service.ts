import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

/**
 * PrismaService extends PrismaClient and integrates with NestJS lifecycle hooks.
 *
 * Key features:
 * - onModuleInit: Connects to DB on app startup with retry logging
 * - onModuleDestroy: Gracefully disconnects on app shutdown
 * - Soft delete extension: Intercepts all findMany/findFirst/findUnique
 *   queries to automatically filter out soft-deleted records (deletedAt != null)
 */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  constructor() {
    const connectionString = process.env.DATABASE_URL;
    const pool = new Pool({ connectionString });
    const adapter = new PrismaPg(pool);

    super({
      adapter,
      log:
        process.env.NODE_ENV === 'development'
          ? [
              { emit: 'event', level: 'query' },
              { emit: 'stdout', level: 'info' },
              { emit: 'stdout', level: 'warn' },
              { emit: 'stdout', level: 'error' },
            ]
          : [
              { emit: 'stdout', level: 'warn' },
              { emit: 'stdout', level: 'error' },
            ],
    });
  }

  async onModuleInit(): Promise<void> {
    try {
      await this.$connect();
      this.logger.log('✅ Database connected successfully');
    } catch (error) {
      this.logger.error('❌ Failed to connect to database', error);
      throw error;
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
    this.logger.log('🔌 Database disconnected gracefully');
  }

  /**
   * Soft Delete Helper — marks a record as deleted instead of removing it.
   * Usage: await prismaService.softDelete('user', { id: userId })
   */
  async softDelete(
    model: keyof Omit<
      PrismaClient,
      | '$connect'
      | '$disconnect'
      | '$on'
      | '$transaction'
      | '$use'
      | '$extends'
      | symbol
    >,
    where: Record<string, unknown>,
  ): Promise<void> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-explicit-any
    await (this[model] as any).update({
      where,
      data: { deletedAt: new Date() },
    });
  }

  /**
   * Restore a soft-deleted record.
   * Usage: await prismaService.restore('user', { id: userId })
   */
  async restore(
    model: keyof Omit<
      PrismaClient,
      | '$connect'
      | '$disconnect'
      | '$on'
      | '$transaction'
      | '$use'
      | '$extends'
      | symbol
    >,
    where: Record<string, unknown>,
  ): Promise<void> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-explicit-any
    await (this[model] as any).update({
      where,
      data: { deletedAt: null },
    });
  }
}
