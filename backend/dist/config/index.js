"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const schema_1 = require("./schema");
dotenv_1.default.config();
const parsed = schema_1.envSchema.safeParse(process.env);
const configData = parsed.success
    ? parsed.data
    : {
        ...process.env,
        NODE_ENV: process.env.NODE_ENV ?? 'development',
        PORT: process.env.PORT ?? '4000',
        APP_ORIGIN: process.env.APP_ORIGIN ?? 'http://localhost:4000',
        CORS_ORIGINS: process.env.CORS_ORIGINS ?? 'http://localhost:4000',
        DATABASE_URL: process.env.DATABASE_URL ?? 'postgresql://postgres:postgres@localhost:5432/acceleration_intelligence?schema=public',
        REDIS_URL: process.env.REDIS_URL ?? 'redis://localhost:6379',
        JWT_ACCESS_TOKEN_SECRET: process.env.JWT_ACCESS_TOKEN_SECRET ?? 'development-access-token-secret-123456',
        JWT_REFRESH_TOKEN_SECRET: process.env.JWT_REFRESH_TOKEN_SECRET ?? 'development-refresh-token-secret-123456',
        JWT_ACCESS_TOKEN_EXPIRES_IN: process.env.JWT_ACCESS_TOKEN_EXPIRES_IN ?? '15m',
        JWT_REFRESH_TOKEN_EXPIRES_IN: process.env.JWT_REFRESH_TOKEN_EXPIRES_IN ?? '7d',
        AZURE_OPENAI_ENDPOINT: process.env.AZURE_OPENAI_ENDPOINT,
        AZURE_OPENAI_KEY: process.env.AZURE_OPENAI_KEY,
        AZURE_BLOB_STORAGE_CONNECTION_STRING: process.env.AZURE_BLOB_STORAGE_CONNECTION_STRING,
        AZURE_BLOB_STORAGE_CONTAINER: process.env.AZURE_BLOB_STORAGE_CONTAINER ?? 'ai-datasets',
        LOG_LEVEL: process.env.LOG_LEVEL ?? 'info',
        SMTP_HOST: process.env.SMTP_HOST,
        SMTP_PORT: process.env.SMTP_PORT,
        SMTP_USER: process.env.SMTP_USER,
        SMTP_PASSWORD: process.env.SMTP_PASSWORD,
        SMTP_FROM: process.env.SMTP_FROM,
    };
exports.config = {
    nodeEnv: configData.NODE_ENV,
    port: Number(configData.PORT),
    appOrigin: configData.APP_ORIGIN,
    corsOrigins: configData.CORS_ORIGINS.split(',').map((origin) => origin.trim()),
    databaseUrl: configData.DATABASE_URL,
    redisUrl: configData.REDIS_URL,
    jwtAccessTokenSecret: configData.JWT_ACCESS_TOKEN_SECRET,
    jwtRefreshTokenSecret: configData.JWT_REFRESH_TOKEN_SECRET,
    jwtAccessTokenExpiresIn: configData.JWT_ACCESS_TOKEN_EXPIRES_IN,
    jwtRefreshTokenExpiresIn: configData.JWT_REFRESH_TOKEN_EXPIRES_IN,
    azureOpenAiEndpoint: configData.AZURE_OPENAI_ENDPOINT,
    azureOpenAiKey: configData.AZURE_OPENAI_KEY,
    azureBlobStorageConnectionString: configData.AZURE_BLOB_STORAGE_CONNECTION_STRING,
    azureBlobStorageContainer: configData.AZURE_BLOB_STORAGE_CONTAINER,
    logLevel: configData.LOG_LEVEL,
    smtpHost: configData.SMTP_HOST,
    smtpPort: configData.SMTP_PORT ? Number(configData.SMTP_PORT) : undefined,
    smtpUser: configData.SMTP_USER,
    smtpPassword: configData.SMTP_PASSWORD,
    smtpFrom: configData.SMTP_FROM,
};
//# sourceMappingURL=index.js.map