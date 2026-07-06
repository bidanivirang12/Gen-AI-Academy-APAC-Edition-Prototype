"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const config_1 = require("./config");
const errorHandler_1 = require("./middleware/errorHandler");
const requestId_1 = require("./middleware/requestId");
const redis_1 = require("./lib/redis");
const logger_1 = __importDefault(require("./utils/logger"));
const route_1 = require("./app/api/v1/health/route");
const routes_1 = require("./routes");
const routes_2 = require("./auth/routes");
const app = (0, express_1.default)();
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({
    origin: config_1.config.corsOrigins,
    credentials: true,
}));
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
app.use(requestId_1.requestIdMiddleware);
app.get('/health', route_1.healthRouter);
app.use('/api/v1/health', route_1.healthRouter);
app.use('/api/v1/auth', routes_2.authRouter);
app.use('/api/v1', routes_1.router);
app.use(errorHandler_1.errorHandler);
const startServer = async () => {
    try {
        await (0, redis_1.connectRedis)();
        app.listen(config_1.config.port, () => {
            logger_1.default.info(`Server listening on port ${config_1.config.port}`);
        });
    }
    catch (error) {
        logger_1.default.error('Failed to start server', { error });
        process.exit(1);
    }
};
const shutdown = async (signal) => {
    logger_1.default.info(`Received ${signal}, shutting down`);
    await (0, redis_1.closeRedis)();
    process.exit(0);
};
process.on('SIGINT', () => {
    void shutdown('SIGINT');
});
process.on('SIGTERM', () => {
    void shutdown('SIGTERM');
});
void startServer();
//# sourceMappingURL=server.js.map