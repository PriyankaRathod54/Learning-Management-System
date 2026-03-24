import express from 'express';
const router = express.Router();
import {
  getCourses,
  getCourseById,
  createCourse,
  addLesson
} from '../controllers/courseController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

router.route('/').get(getCourses).post(protect, admin, createCourse);
router.route('/:id').get(getCourseById);
router.route('/:id/lessons').post(protect, admin, addLesson);

export default router;
