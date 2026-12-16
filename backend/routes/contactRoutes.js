import express from 'express';
import { submitContact, getContacts } from '../controllers/contactController.js';
import { requireAdmin } from '../middleware/adminAuth.js';

const router = express.Router();

router.post('/', submitContact);
router.get('/', requireAdmin, getContacts);

export default router;
