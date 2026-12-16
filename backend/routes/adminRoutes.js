import express from 'express';
import { getDbStatus, waitForDb } from '../config/db.js';
import {
  createAdminSession,
  getConfiguredAdminPassword,
  isAdminSessionConfigured,
  MIN_ADMIN_PASSWORD_LENGTH,
  verifyAdminPassword,
} from '../middleware/adminAuth.js';

const router = express.Router();

// @desc    Verify Admin password/key
// @route   POST /api/admin/login
router.post('/login', async (req, res) => {
  try {
    await waitForDb();
    if (!isAdminSessionConfigured()) {
      return res.status(503).json({
        success: false,
        message: 'Admin access is unavailable. Set ADMIN_SESSION_SECRET to a secret of at least 32 characters.',
      });
    }

    if (!getDbStatus() && !getConfiguredAdminPassword()) {
      const passwordWasSet = Boolean(process.env.ADMIN_PASSWORD);
      return res.status(503).json({
        success: false,
        message: passwordWasSet
          ? `ADMIN_PASSWORD must be at least ${MIN_ADMIN_PASSWORD_LENGTH} characters long. Update backend/.env and restart the backend.`
          : `Set ADMIN_PASSWORD to a private password of at least ${MIN_ADMIN_PASSWORD_LENGTH} characters in backend/.env, then restart the backend.`,
      });
    }

    const { password } = req.body;
    if (!await verifyAdminPassword(password)) {
      return res.status(401).json({
        success: false,
        message: 'Invalid admin password.',
      });
    }

    const token = createAdminSession();
    if (!token) {
      return res.status(503).json({
        success: false,
        message: 'Admin sessions are unavailable until ADMIN_SESSION_SECRET is configured.',
      });
    }

    return res.status(200).json({
      success: true,
      token,
      expiresIn: 8 * 60 * 60,
    });
  } catch (error) {
    console.error('[Admin Login Error]:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Unable to verify admin credentials.',
    });
  }
});

export default router;
