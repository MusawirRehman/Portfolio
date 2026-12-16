import express from 'express';
import { getSkills, createSkill } from '../controllers/skillController.js';
import { requireAdmin } from '../middleware/adminAuth.js';

const router = express.Router();

router.get('/', getSkills);
router.post('/', requireAdmin, createSkill);

export default router;
