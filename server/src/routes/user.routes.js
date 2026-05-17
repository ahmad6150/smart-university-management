import { Router } from 'express';
import { listUsers, updateMe } from '../controllers/user.controller.js';
import { requireAdmin, requireAuth } from '../middleware/auth.middleware.js';

const router = Router();

router.patch('/me', requireAuth, updateMe);
router.get('/', requireAuth, requireAdmin, listUsers);

export default router;
