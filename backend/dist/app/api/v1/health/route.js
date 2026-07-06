"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.healthRouter = void 0;
exports.healthHandler = healthHandler;
const prisma_1 = __importDefault(require("../../../../lib/prisma"));
const redis_1 = require("../../../../lib/redis");
async function healthHandler(req, res) {
    const requestId = res.locals.requestId ?? req.get('x-request-id') ?? 'unknown';
    try {
        await prisma_1.default.$queryRaw `SELECT 1 as result`;
        await (0, redis_1.connectRedis)();
        await redis_1.redisClient.ping();
        res.status(200).json({ success: true, requestId, data: { status: 'ok' } });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            requestId,
            error: {
                code: 'HEALTH_CHECK_FAILED',
                message: 'Dependency check failed',
            },
        });
    }
}
const healthRouter = async (req, res) => {
    await healthHandler(req, res);
};
exports.healthRouter = healthRouter;
//# sourceMappingURL=route.js.map