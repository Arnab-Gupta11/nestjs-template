import { defineConfig } from 'prisma/config';
import * as dotenv from 'dotenv';
import * as fs from 'fs';

// Load .env.development if it exists, otherwise fallback to .env
if (fs.existsSync('.env.development')) {
  dotenv.config({ path: '.env.development' });
} else {
  dotenv.config();
}

/**
 * Prisma v7 Config File (prisma.config.ts)
 *
 * In Prisma v7, database connection URLs are no longer in schema.prisma.
 * They are now configured here for better separation of concerns.
 *
 * See: https://pris.ly/d/prisma7-client-config
 */
export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
