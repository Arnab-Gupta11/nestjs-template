import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

/**
 * RedisService wraps ioredis with a clean, type-safe API and NestJS lifecycle hooks.
 *
 * Features:
 * - Connects on module init, disconnects on destroy
 * - Type-safe get/set/del/exists operations
 * - TTL (Time-to-live) support for cache expiration
 * - JSON serialization/deserialization built-in
 */
@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private client: Redis;

  constructor(private readonly configService: ConfigService) {
    this.client = new Redis({
      host: this.configService.get<string>('redis.host', 'localhost'),
      port: this.configService.get<number>('redis.port', 6379),
      password: this.configService.get<string>('redis.password'),
      db: this.configService.get<number>('redis.db', 0),
      // Retry strategy for connection failures
      retryStrategy: (times: number) => {
        if (times > 3) {
          this.logger.error('❌ Redis connection failed after 3 retries');
          return null; // Stop retrying
        }
        return Math.min(times * 200, 2000); // Retry with increasing delay
      },
      lazyConnect: true,
    });

    this.client.on('error', (err: Error) => {
      this.logger.warn(`Redis error: ${err.message}`);
    });
  }

  async onModuleInit(): Promise<void> {
    try {
      await this.client.connect();
      this.logger.log('✅ Redis connected successfully');
    } catch (error) {
      // Redis connection failure is non-fatal — app can work without cache
      this.logger.warn('⚠️  Redis connection failed. Caching will be unavailable.');
      this.logger.warn(error);
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.client.quit();
    this.logger.log('🔌 Redis disconnected gracefully');
  }

  /**
   * Get a value by key. Returns parsed JSON or raw string.
   */
  async get<T>(key: string): Promise<T | null> {
    const value = await this.client.get(key);
    if (!value) return null;
    try {
      return JSON.parse(value) as T;
    } catch {
      return value as unknown as T;
    }
  }

  /**
   * Set a key-value pair with optional TTL (in seconds).
   */
  async set(key: string, value: unknown, ttlSeconds?: number): Promise<void> {
    const serialized = JSON.stringify(value);
    if (ttlSeconds) {
      await this.client.setex(key, ttlSeconds, serialized);
    } else {
      await this.client.set(key, serialized);
    }
  }

  /**
   * Delete one or more keys.
   */
  async del(...keys: string[]): Promise<void> {
    await this.client.del(...keys);
  }

  /**
   * Check if a key exists.
   */
  async exists(key: string): Promise<boolean> {
    const count = await this.client.exists(key);
    return count > 0;
  }

  /**
   * Set key expiry in seconds.
   */
  async expire(key: string, ttlSeconds: number): Promise<void> {
    await this.client.expire(key, ttlSeconds);
  }

  /**
   * Get remaining TTL of a key (in seconds). Returns -1 if no TTL.
   */
  async ttl(key: string): Promise<number> {
    return this.client.ttl(key);
  }

  /**
   * Access the raw ioredis client for advanced operations.
   */
  getClient(): Redis {
    return this.client;
  }
}
