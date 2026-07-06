import type { Request, Response } from 'express';
import prisma from '../../../../lib/prisma';
import { connectRedis, redisClient } from '../../../../lib/redis';

export async function healthHandler(req: Request, res: Response): Promise<void> {
  const requestId = (res.locals.requestId as string | undefined) ?? req.get('x-request-id') ?? 'unknown';

  try {
    await prisma.$queryRaw`SELECT 1 as result`;
    await connectRedis();
    await redisClient.ping();

    res.status(200).json({ success: true, requestId, data: { status: 'ok' } });
  } catch (error) {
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

export const healthRouter = async (req: Request, res: Response): Promise<void> => {
  await healthHandler(req, res);
};
