import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Course from './models/Course.js';
import Lesson from './models/Lesson.js';
import connectDB from './config/db.js';

dotenv.config();

connectDB();

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123',
    role: 'admin',
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
  },
];

const categories = ['Computer Science', 'Web Development', 'Data Science', 'Cybersecurity'];
const youtubeEmbeds = [
  'https://www.youtube.com/embed/kqtD5dpn9C8',
  'https://www.youtube.com/embed/vEQ8CXFWLZU',
  'https://www.youtube.com/embed/Mo4vzjvPt8w',
  'https://www.youtube.com/embed/RBSGKlAvoiM',
  'https://www.youtube.com/embed/UB1O30fR-EE',
  'https://www.youtube.com/embed/1PnVor36_40',
  'https://www.youtube.com/embed/3Kq1MIfTWCE',
  'https://www.youtube.com/embed/ukzFI9rgwfU'
];

const categoryImages = {
  'Computer Science': [
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1550439062-609e1531270e?w=800&auto=format&fit=crop'
  ],
  'Web Development': [
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1581276879432-15e50529f34b?w=800&auto=format&fit=crop'
  ],
  'Data Science': [
    'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&auto=format&fit=crop'
  ],
  'Cybersecurity': [
    'https://images.unsplash.com/photo-1526379095098-d400fd0bfce8?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop'
  ]
};

const instructors = ['Dr. Angela Yu', 'Colt Steele', 'Brad Traversy', 'Andrew Ng', 'Kevin Mitnick', 'Kent C. Dodds', 'NetworkChuck', 'Maximilian Schwarzmüller', 'Jonas Schmedtmann', 'Academind', 'Fireship'];

// Generate 10 free courses
const freeCourses = Array.from({ length: 10 }).map((_, i) => ({
  title: `Free Bootcamp: ${categories[i % categories.length]} Fundamentals ${i + 1}`,
  description: `A fast-paced, completely free introduction to ${categories[i % categories.length]}. Perfect for beginners looking to break into the industry without spending a dime. We cover the absolute essentials to give you a foundation.`,
  instructor: instructors[Math.floor(Math.random() * instructors.length)],
  price: 0,
  category: categories[i % categories.length],
  thumbnail: categoryImages[categories[i % categories.length]][i % 2],
  rating: (Math.random() * (5 - 4) + 4).toFixed(1),
  numReviews: Math.floor(Math.random() * 500) + 50,
  lessonsData: [
    {
      title: 'Course Introduction',
      videoUrl: youtubeEmbeds[Math.floor(Math.random() * youtubeEmbeds.length)],
      description: 'Welcome to this free introductory course!',
      order: 1,
    },
    {
      title: 'Chapter 1: Getting Started',
      videoUrl: youtubeEmbeds[Math.floor(Math.random() * youtubeEmbeds.length)],
      description: 'Setting up your environment and first steps.',
      order: 2,
    }
  ]
}));

// Generate 20 paid courses
const paidCourses = Array.from({ length: 20 }).map((_, i) => ({
  title: `The Complete ${categories[i % categories.length]} Masterclass 2026 Edition ${i + 1}`,
  description: `Master ${categories[i % categories.length]} from scratch! This comprehensive, premium course takes you from beginner to advanced. Build real-world projects, conquer your interviews, and get hired. Contains hours of structured high-quality content.`,
  instructor: instructors[Math.floor(Math.random() * instructors.length)],
  price: [49.99, 89.99, 129.99, 149.99, 199.99, 84.99, 59.99][Math.floor(Math.random() * 7)],
  category: categories[i % categories.length],
  thumbnail: categoryImages[categories[i % categories.length]][(i + 1) % 2],
  rating: (Math.random() * (5 - 4.2) + 4.2).toFixed(1),
  numReviews: Math.floor(Math.random() * 5000) + 120,
  lessonsData: [
    {
      title: 'Module 1: Complete Fundamentals',
      videoUrl: youtubeEmbeds[Math.floor(Math.random() * youtubeEmbeds.length)],
      description: 'Everything you need to know to get started.',
      order: 1,
    },
    {
      title: 'Module 2: Advanced Concept Deep Dive',
      videoUrl: youtubeEmbeds[Math.floor(Math.random() * youtubeEmbeds.length)],
      description: 'Diving deep into complex, advanced paradigms.',
      order: 2,
    },
    {
      title: 'Module 3: Building The Capstone Project',
      videoUrl: youtubeEmbeds[Math.floor(Math.random() * youtubeEmbeds.length)],
      description: 'Putting it all together to build something real.',
      order: 3,
    }
  ]
}));

const sampleCourses = [...freeCourses, ...paidCourses];

const importData = async () => {
  try {
    await Lesson.deleteMany();
    await Course.deleteMany();
    await User.deleteMany();

    const createdUsers = await User.insertMany(users);
    
    // Seed Courses & Lessons
    for (const courseData of sampleCourses) {
        const { lessonsData, ...courseFields } = courseData;
        
        const course = new Course(courseFields);
        await course.save();
        
        for (const lesson of lessonsData) {
            const newLesson = new Lesson({
                ...lesson,
                courseId: course._id
            });
            await newLesson.save();
        }
    }

    console.log(`Data Imported! Total Courses: ${sampleCourses.length}`);
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

importData();
