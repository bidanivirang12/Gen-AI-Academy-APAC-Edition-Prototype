"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = exports.ApiError = void 0;
exports.formatErrorResponse = formatErrorResponse;
const logger_1 = __importDefault(require("../utils/logger"));
class ApiError extends Error {
    statusCode;
    errorCode;
    details;
    constructor(message, statusCode = 500, errorCode = 'INTERNAL_SERVER_ERROR', details) {
        super(message);
        this.statusCode = statusCode;
        this.errorCode = errorCode;
        this.details = details;
    }
}
exports.ApiError = ApiError;
function formatErrorResponse(requestId, error) {
    return {
        success: false,
        requestId,
        error: {
            code: error.errorCode,
            message: error.message,
            details: error.details ?? null,
            timestamp: new Date().toISOString(),
        },
    };
}
const errorHandler = (error, req, res, _next) => {
    const requestId = res.locals.requestId ?? req.get('x-request-id') ?? 'unknown';
    if (error instanceof ApiError) {
        logger_1.default.warn('Request failed', { requestId, statusCode: error.statusCode, errorCode: error.errorCode });
        res.status(error.statusCode).json(formatErrorResponse(requestId, error));
        return;
    }
    logger_1.default.error('Unhandled error', { requestId, error });
    res.status(500).json(formatErrorResponse(requestId, new ApiError('Internal server error', 500, 'INTERNAL_SERVER_ERROR')));
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=errorHandler.js.map