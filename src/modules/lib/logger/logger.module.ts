import { Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LoggerModule as PinoLoggerModule } from 'nestjs-pino';

/**
 * Global Logger Module using Pino for structured JSON logging.
 *
 * Features:
 * - JSON formatted logs in production
 * - Pretty-printed, colorized logs in development
 * - Automatic request/response logging via pino-http
 * - Correlation ID (x-request-id) included in every log entry
 * - Log level controlled by NODE_ENV
 */
@Global()
@Module({
  imports: [
    PinoLoggerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const isProduction = configService.get<string>('app.env') === 'production';

        return {
          forRoutes: ['{*path}'],
          pinoHttp: {
            level: isProduction ? 'info' : 'debug',
            // In development use pino-pretty for readability
            transport: isProduction
              ? undefined
              : {
                  target: 'pino-pretty',
                  options: {
                    colorize: true,
                    singleLine: true,
                    translateTime: "yyyy-mm-dd'T'HH:MM:ss.l",
                    ignore: 'pid,hostname',
                  },
                },
            // Serialize request details in logs
            serializers: {
              req: (req: any) => ({
                id: req.id,
                method: req.method,
                url: req.url,
                query: req.query,
                params: req.params,
                // Do NOT log Authorization header (security)
                headers: {
                  'user-agent': req.headers['user-agent'],
                  'content-type': req.headers['content-type'],
                  'x-request-id': req.headers['x-request-id'],
                },
              }),
              res: (res: any) => ({
                statusCode: res.statusCode,
              }),
            },
            // Auto-generate request ID if not present
            genReqId: (req: any) =>
              req.headers['x-request-id'] ?? crypto.randomUUID(),
            // Customize log message for HTTP requests
            customLogLevel: (_req: any, res: any, err: any) => {
              if (err || res.statusCode >= 500) return 'error';
              if (res.statusCode >= 400) return 'warn';
              return 'info';
            },
            customSuccessMessage: (req: any, res: any) =>
              `${req.method} ${res.statusCode}`,
            customErrorMessage: (req: any, res: any, err: any) => 
              `${req.method} ${res.statusCode} - ${err.message}`,
          },
        };
      },
    }),
  ],
})
export class AppLoggerModule {}
