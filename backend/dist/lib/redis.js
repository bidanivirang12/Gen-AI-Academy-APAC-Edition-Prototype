"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisClient = void 0;
exports.connectRedis = connectRedis;
exports.closeRedis = closeRedis;
const redis_1 = require("redis");
const config_1 = require("../config");
exports.redisClient = (0, redis_1.createClient)({ url: config_1.config.redisUrl });
exports.redisClient.on('error', (error) => {
    console.error('Redis Client Error', error);
});
async function connectRedis() {
    if (!exports.redisClient.isOpen) {
        await exports.redisClient.connect();
    }
}
async function closeRedis() {
    if (exports.redisClient.isOpen) {
        await exports.redisClient.disconnect();
    }
}
//# sourceMappingURL=redis.js.map