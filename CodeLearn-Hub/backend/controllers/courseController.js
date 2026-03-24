import asyncHandler from 'express-async-handler';
import Course from '../models/Course.js';
import Lesson from '../models/Lesson.js';

// @desc    Fetch all courses
// @route   GET /api/courses
// @access  Public
const getCourses = asyncHandler(async (req, res) => {
  const keyword = req.query.keyword
    ? {
        title: {
          $regex: req.query.keyword,
          $options: 'i',
        },
      }
    : {};

  const sort = req.query.sort === 'free' ? { price: 1 } : req.query.sort === 'paid' ? { price: -1 } : {};
  let queryOptions = { ...keyword };
  
  if (req.query.category) {
      queryOptions.category = req.query.category;
  }
  
  if (req.query.type === 'free') {
      queryOptions.price = 0;
  } else if (req.query.type === 'paid') {
      queryOptions.price = { $gt: 0 };
  }

  const courses = await Course.find(queryOptions).sort(sort);
  res.json(courses);
});

// @desc    Fetch single course with lessons
// @route   GET /api/courses/:id
// @access  Public
const getCourseById = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (course) {
    const lessons = await Lesson.find({ courseId: course._id }).sort({ order: 1 });
    res.json({ ...course.toObject(), lessons });
  } else {
    res.status(404);
    throw new Error('Course not found');
  }
});

// @desc    Create a course
// @route   POST /api/courses
// @access  Private/Admin
const createCourse = asyncHandler(async (req, res) => {
  const { title, description, instructor, price, category, thumbnail } = req.body;

  const course = new Course({
    title: title || 'Sample Name',
    price: price || 0,
    instructor: instructor || 'Sample Instructor',
    category: category || 'Sample Category',
    thumbnail: thumbnail || '/images/sample.jpg',
    description: description || 'Sample Description',
  });

  const createdCourse = await course.save();
  res.status(201).json(createdCourse);
});

// @desc    Add lesson to a course
// @route   POST /api/courses/:id/lessons
// @access  Private/Admin
const addLesson = asyncHandler(async (req, res) => {
  const { title, videoUrl, description, order } = req.body;
  const courseId = req.params.id;

  const course = await Course.findById(courseId);
  if (course) {
    const lesson = new Lesson({
      courseId,
      title,
      videoUrl,
      description,
      order,
    });
    
    const createdLesson = await lesson.save();
    res.status(201).json(createdLesson);
  } else {
    res.status(404);
    throw new Error('Course not found');
  }
});

export { getCourses, getCourseById, createCourse, addLesson };
