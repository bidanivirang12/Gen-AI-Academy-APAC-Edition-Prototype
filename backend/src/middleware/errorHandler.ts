import type { ErrorRequestHandler, Request, Response } from 'express';
import logger from '../utils/logger';

export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly errorCode: string;
  public readonly details?: unknown;

  constructor(message: string, statusCode = 500, errorCode = 'INTERNAL_SERVER_ERROR', details?: unknown) {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.details = details;
  }
}

export function formatErrorResponse(requestId: string, error: ApiError) {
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

export const errorHandler: ErrorRequestHandler = (error, req: Request, res: Response, _next) => {
  const requestId = (res.locals.requestId as string | undefined) ?? req.get('x-request-id') ?? 'unknown';

  if (error instanceof ApiError) {
    logger.warn('Request failed', { requestId, statusCode: error.statusCode, errorCode: error.errorCode });
    res.status(error.statusCode).json(formatErrorResponse(requestId, error));
    return;
  }

  logger.error('Unhandled error', { requestId, error });
  res.status(500).json(
    formatErrorResponse(requestId, new ApiError('Internal server error', 500, 'INTERNAL_SERVER_ERROR')),
  );
};
