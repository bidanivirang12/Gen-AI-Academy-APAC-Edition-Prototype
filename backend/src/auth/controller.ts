import type { Request, Response } from 'express';
import { loginUser, logoutAllDevices, logoutUser, refreshAccessToken, registerUser } from './service';

export async function registerController(req: Request, res: Response): Promise<void> {
  try {
    const { email, password } = req.body as { email?: string; password?: string };
    const result = await registerUser(email ?? '', password ?? '', {
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to register user';
    res.status(400).json({ success: false, error: { code: 'REGISTRATION_FAILED', message } });
  }
}

export async function loginController(req: Request, res: Response): Promise<void> {
  try {
    const { email, password } = req.body as { email?: string; password?: string };
    const result = await loginUser(email ?? '', password ?? '', {
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to log in';
    res.status(401).json({ success: false, error: { code: 'AUTHENTICATION_FAILED', message } });
  }
}

export async function refreshController(req: Request, res: Response): Promise<void> {
  try {
    const { refreshToken } = req.body as { refreshToken?: string };
    const result = await refreshAccessToken(refreshToken ?? '', {
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to refresh token';
    res.status(401).json({ success: false, error: { code: 'AUTHENTICATION_FAILED', message } });
  }
}

export async function logoutController(req: Request, res: Response): Promise<void> {
  try {
    const { refreshToken } = req.body as { refreshToken?: string };
    await logoutUser(refreshToken ?? '');
    res.status(200).json({ success: true, data: { revoked: true } });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to log out';
    res.status(400).json({ success: false, error: { code: 'LOGOUT_FAILED', message } });
  }
}

export async function logoutAllController(req: Request, res: Response): Promise<void> {
  try {
    const userId = (res.locals.user as { sub?: string } | undefined)?.sub;
    if (!userId) {
      res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Missing authenticated user' } });
      return;
    }

    await logoutAllDevices(userId);
    res.status(200).json({ success: true, data: { revoked: true } });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to log out all devices';
    res.status(400).json({ success: false, error: { code: 'LOGOUT_FAILED', message } });
  }
}
