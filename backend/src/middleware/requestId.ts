import { randomUUID } from 'crypto';
import type { NextFunction, Request, Response } from 'express';

export function createRequestId(): string {
  return `req_${randomUUID()}`;
}

export function requestIdMiddleware(req: Request, res: Response, next: NextFunction): void {
  const requestId = req.get('x-request-id') ?? createRequestId();
  res.locals.requestId = requestId;
  res.setHeader('x-request-id', requestId);
  next();
}
