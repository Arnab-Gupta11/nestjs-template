import { registerAs } from '@nestjs/config';

export default registerAs('swagger', () => ({
  enabled: process.env.SWAGGER_ENABLED === 'true',
  path: process.env.SWAGGER_PATH ?? 'api/docs',
  title: process.env.SWAGGER_TITLE ?? 'NestJS Template API',
  description: process.env.SWAGGER_DESCRIPTION ?? 'API Documentation',
  version: process.env.SWAGGER_VERSION ?? '1.0.0',
}));
