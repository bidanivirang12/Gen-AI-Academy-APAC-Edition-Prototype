import { Router } from 'express';
import { authenticate, requirePermission } from '../middleware/auth';

export const router = Router();

router.get('/me', authenticate, (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      user: res.locals.user,
    },
  });
});

router.get('/reports', authenticate, requirePermission('report.read'), (_req, res) => {
  res.status(200).json({
    success: true,
    data: {
      reports: [],
    },
  });
});
