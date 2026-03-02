import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// GET /api/subscriptions
router.get('/', authMiddleware, (_req, res) => {
  res.json({ message: 'Get subscription endpoint - TODO' });
});

// PUT /api/subscriptions
router.put('/', authMiddleware, (_req, res) => {
  res.json({ message: 'Update subscription endpoint - TODO' });
});

export default router;
