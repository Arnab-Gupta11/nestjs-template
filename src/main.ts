import { NestFactory, HttpAdapterHost, Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { ClassSerializerInterceptor } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import { Logger } from 'nestjs-pino';

import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { TimeoutInterceptor } from './common/interceptors/timeout.interceptor';
import { globalValidationPipe } from './common/pipes/validation.pipe';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, {
    // Disable default logger, use Pino instead
    bufferLogs: true, 
  });

  // Get ConfigService for environment variables
  const configService = app.get(ConfigService);
  const port = configService.get<number>('app.port', 3000);
  const appName = configService.get<string>('app.name', 'NestJS Template');
  const env = configService.get<string>('app.env', 'development');

  // =========================================================================
  // 1. Logger Setup
  // =========================================================================
  app.useLogger(app.get(Logger));

  // =========================================================================
  // 2. Security & Middleware Setup
  // =========================================================================
  app.use(helmet());
  app.use(compression());
  app.use(cookieParser());

  const corsOrigins = configService.get<string>('app.corsOrigins', '');
  app.enableCors({
    origin: corsOrigins ? corsOrigins.split(',') : '*',
    credentials: true,
  });

  // =========================================================================
  // 3. Global Filters, Interceptors, and Pipes
  // =========================================================================
  const httpAdapterHost = app.get(HttpAdapterHost);
  app.useGlobalFilters(new AllExceptionsFilter(httpAdapterHost));
  app.useGlobalInterceptors(
    new TransformInterceptor(),
    new TimeoutInterceptor(),
    new ClassSerializerInterceptor(app.get(Reflector)),
  );
  app.useGlobalPipes(globalValidationPipe);

  // Prefix all routes with /api/v1 (can be made configurable if needed)
  app.setGlobalPrefix('api/v1', {
    exclude: ['/'],
  });

  // Enable Graceful Shutdown (Triggers OnModuleDestroy hooks)
  app.enableShutdownHooks();

  // =========================================================================
  // 4. Swagger / OpenAPI Setup
  // =========================================================================
  const swaggerEnabled = configService.get<boolean>('swagger.enabled', true);
  if (swaggerEnabled) {
    const swaggerPath = configService.get<string>('swagger.path', 'api/docs');
    const config = new DocumentBuilder()
      .setTitle(configService.get<string>('swagger.title', 'API Documentation'))
      .setDescription(
        configService.get<string>('swagger.description', 'API Description'),
      )
      .setVersion(configService.get<string>('swagger.version', '1.0.0'))
      .addBearerAuth()
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup(swaggerPath, app, document, {
      swaggerOptions: {
        persistAuthorization: true,
      },
    });
  }

  // =========================================================================
  // 5. Start Application
  // =========================================================================
  await app.listen(port);

  const logger = app.get(Logger);
  logger.log(`🚀 [${env}] ${appName} is running on: http://localhost:${port}/api/v1`);
  if (swaggerEnabled) {
    const swaggerPath = configService.get<string>('swagger.path', 'api/docs');
    logger.log(`📚 Swagger Docs available at: http://localhost:${port}/${swaggerPath}`);
  }
}

void bootstrap();

