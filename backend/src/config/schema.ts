import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.string().default('4000'),
  APP_ORIGIN: z.string().url().default('http://localhost:4000'),
  CORS_ORIGINS: z.string().default('http://localhost:4000'),
  DATABASE_URL: z.string().default('postgresql://postgres:postgres@localhost:5432/acceleration_intelligence?schema=public'),
  REDIS_URL: z.string().default('redis://localhost:6379'),
  JWT_ACCESS_TOKEN_SECRET: z.string().min(16).default('development-access-token-secret-123456'),
  JWT_REFRESH_TOKEN_SECRET: z.string().min(16).default('development-refresh-token-secret-123456'),
  JWT_ACCESS_TOKEN_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_TOKEN_EXPIRES_IN: z.string().default('7d'),
  AZURE_OPENAI_ENDPOINT: z.string().optional(),
  AZURE_OPENAI_KEY: z.string().optional(),
  AZURE_BLOB_STORAGE_CONNECTION_STRING: z.string().optional(),
  AZURE_BLOB_STORAGE_CONTAINER: z.string().default('ai-datasets'),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.string().optional(),
  SMTP_USER: z.string().optional(),
  SMTP_PASSWORD: z.string().optional(),
  SMTP_FROM: z.string().optional(),
});

export type EnvironmentVariables = z.infer<typeof envSchema>;
