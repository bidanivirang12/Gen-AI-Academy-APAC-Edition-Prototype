"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRequestId = createRequestId;
exports.requestIdMiddleware = requestIdMiddleware;
const crypto_1 = require("crypto");
function createRequestId() {
    return `req_${(0, crypto_1.randomUUID)()}`;
}
function requestIdMiddleware(req, res, next) {
    const requestId = req.get('x-request-id') ?? createRequestId();
    res.locals.requestId = requestId;
    res.setHeader('x-request-id', requestId);
    next();
}
//# sourceMappingURL=requestId.js.map