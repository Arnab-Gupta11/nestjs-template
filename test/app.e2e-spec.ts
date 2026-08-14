import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import { PrismaService } from '../src/modules/lib/prisma/prisma.service';
import { HealthCheckService } from '@nestjs/terminus';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Note: We bypass Prisma connecting logic to keep this E2E test simple.
    // In a real scenario, you'd use a test database or mock PrismaService.
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
    .overrideProvider(PrismaService)
    .useValue({
      $queryRaw: jest.fn().mockResolvedValue([1]),
    })
    .overrideProvider(HealthCheckService)
    .useValue({
      check: jest.fn().mockResolvedValue({ status: 'ok', info: {}, error: {}, details: {} }),
    })
    .compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
  });

  it('/health (GET)', () => {
    return request(app.getHttpServer())
      .get('/health')
      .expect(200);
  });
});
