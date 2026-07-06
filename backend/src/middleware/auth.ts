import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config';
import { hasPermission } from '../auth/service';

interface JwtPayload {
  sub: string;
  email: string;
  roles: string[];
  permissions: string[];
}

export function authenticate(req: Request, res: Response, next: NextFunction): void {
  const header = req.get('authorization');
  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Missing bearer token' } });
    return;
  }

  const token = header.slice(7);
  try {
    const decoded = jwt.verify(token, config.jwtAccessTokenSecret) as JwtPayload;
    res.locals.user = decoded;
    next();
  } catch {
    res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Invalid bearer token' } });
  }
}

export function requirePermission(permission: string) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const user = res.locals.user as JwtPayload | undefined;
    if (!user) {
      res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Missing authenticated user' } });
      return;
    }

    if (!hasPermission(user.permissions, permission)) {
      res.status(403).json({ success: false, error: { code: 'FORBIDDEN', message: 'Permission denied' } });
      return;
    }

    next();
  };
}
