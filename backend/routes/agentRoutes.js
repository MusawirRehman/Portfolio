import express from 'express';
import { chatWithAgent } from '../controllers/agentController.js';

const router = express.Router();

router.route('/chat').post(chatWithAgent);

export default router;
