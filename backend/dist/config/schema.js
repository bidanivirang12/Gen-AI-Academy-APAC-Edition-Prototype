"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.envSchema = void 0;
const zod_1 = require("zod");
exports.envSchema = zod_1.z.object({
    NODE_ENV: zod_1.z.enum(['development', 'test', 'production']).default('development'),
    PORT: zod_1.z.string().default('4000'),
    APP_ORIGIN: zod_1.z.string().url().default('http://localhost:4000'),
    CORS_ORIGINS: zod_1.z.string().default('http://localhost:4000'),
    DATABASE_URL: zod_1.z.string().default('postgresql://postgres:postgres@localhost:5432/acceleration_intelligence?schema=public'),
    REDIS_URL: zod_1.z.string().default('redis://localhost:6379'),
    JWT_ACCESS_TOKEN_SECRET: zod_1.z.string().min(16).default('development-access-token-secret-123456'),
    JWT_REFRESH_TOKEN_SECRET: zod_1.z.string().min(16).default('development-refresh-token-secret-123456'),
    JWT_ACCESS_TOKEN_EXPIRES_IN: zod_1.z.string().default('15m'),
    JWT_REFRESH_TOKEN_EXPIRES_IN: zod_1.z.string().default('7d'),
    AZURE_OPENAI_ENDPOINT: zod_1.z.string().optional(),
    AZURE_OPENAI_KEY: zod_1.z.string().optional(),
    AZURE_BLOB_STORAGE_CONNECTION_STRING: zod_1.z.string().optional(),
    AZURE_BLOB_STORAGE_CONTAINER: zod_1.z.string().default('ai-datasets'),
    LOG_LEVEL: zod_1.z.enum(['debug', 'info', 'warn', 'error']).default('info'),
    SMTP_HOST: zod_1.z.string().optional(),
    SMTP_PORT: zod_1.z.string().optional(),
    SMTP_USER: zod_1.z.string().optional(),
    SMTP_PASSWORD: zod_1.z.string().optional(),
    SMTP_FROM: zod_1.z.string().optional(),
});
//# sourceMappingURL=schema.js.map