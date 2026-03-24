import asyncHandler from 'express-async-handler';
import Payment from '../models/Payment.js';
import User from '../models/User.js';
import Course from '../models/Course.js';

// @desc    Mock a payment process
// @route   POST /api/payments
// @access  Private
const createPayment = asyncHandler(async (req, res) => {
  const { courseId } = req.body;
  
  const course = await Course.findById(courseId);
  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }

  // Mock successful payment
  const payment = new Payment({
    userId: req.user._id,
    courseId,
    paymentStatus: 'Completed',
    paymentId: `mock_pi_${Math.random().toString(36).substr(2, 9)}`,
  });

  const createdPayment = await payment.save();

  // Add course to user enrolled courses
  const user = await User.findById(req.user._id);
  if (!user.enrolledCourses.includes(courseId)) {
    user.enrolledCourses.push(courseId);
    await user.save();
  }

  res.status(201).json({
      message: 'Payment Successful',
      payment: createdPayment,
      courseId
  });
});

// @desc    Get all payments
// @route   GET /api/payments
// @access  Private/Admin
const getPayments = asyncHandler(async (req, res) => {
  const payments = await Payment.find({}).populate('userId', 'id name email').populate('courseId', 'id title');
  res.json(payments);
});

export { createPayment, getPayments };
