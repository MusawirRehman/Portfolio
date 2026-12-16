import express from 'express';
import {
  getProjects,
  getProjectByIdOrSlug,
  createProject,
  deleteProject,
} from '../controllers/projectController.js';
import { requireAdmin } from '../middleware/adminAuth.js';

const router = express.Router();

router.route('/').get(getProjects).post(requireAdmin, createProject);
router.route('/:idOrSlug').get(getProjectByIdOrSlug).delete(requireAdmin, deleteProject);

export default router;
