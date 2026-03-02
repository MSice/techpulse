import { Router } from 'express';

const router = Router();

// POST /api/auth/register
router.post('/register', (_req, res) => {
  res.json({ message: 'Register endpoint - TODO' });
});

// POST /api/auth/login
router.post('/login', (_req, res) => {
  res.json({ message: 'Login endpoint - TODO' });
});

// POST /api/auth/refresh
router.post('/refresh', (_req, res) => {
  res.json({ message: 'Refresh token endpoint - TODO' });
});

export default router;
