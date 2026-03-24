import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Star } from 'lucide-react';

const CourseCard = ({ course }) => {
  return (
    <div className="card h-full flex flex-col group">
      <div className="relative overflow-hidden aspect-video">
        <img 
          src={course.thumbnail} 
          alt={course.title} 
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {course.price === 0 && (
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg shadow-green-500/40 flex items-center transform -rotate-2 hover:rotate-0 transition-transform">
              <span className="mr-1">🔥</span> 100% FREE
            </div>
          )}
        </div>
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-sm font-bold shadow-sm whitespace-nowrap">
          {course.price === 0 ? <span className="text-green-600 uppercase tracking-wide">Free</span> : <span className="text-primary-700">${course.price}</span>}
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary-600 bg-primary-50 px-2 py-1 rounded-full">{course.category}</span>
          <div className="flex items-center text-yellow-500 text-sm">
            <Star className="w-4 h-4 fill-current" />
            <span className="ml-1 text-gray-600 font-medium">{course.rating || 'New'}</span>
          </div>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2 group-hover:text-primary-600 transition-colors">{course.title}</h3>
        <p className="text-sm text-gray-500 mb-4 font-medium">{course.instructor}</p>
        
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-100">
          <div className="flex items-center text-sm text-gray-500">
            <BookOpen className="w-4 h-4 mr-1.5" />
            <span>Lessons included</span>
          </div>
          <Link 
            to={`/course/${course._id}`} 
            className="text-primary-600 font-semibold text-sm hover:text-primary-700 hover:underline"
          >
            View Details &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
