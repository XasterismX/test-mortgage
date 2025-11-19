import { defineConfig } from 'drizzle-kit';
import * as dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  schema: './src/**/**/schemas/*.ts',
  out: './database/migrations',
  dialect: 'mysql',
  dbCredentials: {
    host: process.env.HOST || 'localhost',
    port: parseInt(process.env.PORT || '3306'),
    user: process.env.USER,
    password: process.env.PASSWORD || undefined,
    database: process.env.DATABASE || 'test',
  },
  verbose: true,
  strict: true,
}); 