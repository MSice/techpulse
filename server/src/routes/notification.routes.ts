import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// GET /api/notifications
router.get('/', authMiddleware, (_req, res) => {
  res.json({ message: 'Get notifications endpoint - TODO' });
});

// GET /api/notifications/:id
router.get('/:id', authMiddleware, (_req, res) => {
  res.json({ message: 'Get notification detail endpoint - TODO' });
});

// PUT /api/notifications/:id/read
router.put('/:id/read', authMiddleware, (_req, res) => {
  res.json({ message: 'Mark as read endpoint - TODO' });
});

// PUT /api/notifications/read-all
router.put('/read-all', authMiddleware, (_req, res) => {
  res.json({ message: 'Mark all as read endpoint - TODO' });
});

export default router;
