import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// GET /api/users/profile
router.get('/profile', authMiddleware, (_req, res) => {
  res.json({ message: 'Get profile endpoint - TODO' });
});

// PUT /api/users/profile
router.put('/profile', authMiddleware, (_req, res) => {
  res.json({ message: 'Update profile endpoint - TODO' });
});

export default router;
