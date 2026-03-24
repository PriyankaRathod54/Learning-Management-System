import express from 'express';
const router = express.Router();
import { processChat } from '../controllers/chatController.js';

router.post('/', processChat);

export default router;
