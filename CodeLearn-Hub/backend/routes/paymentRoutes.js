import express from 'express';
const router = express.Router();
import { createPayment, getPayments } from '../controllers/paymentController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

router.route('/').post(protect, createPayment).get(protect, admin, getPayments);

export default router;
