import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Lock, PlayCircle, Star, CheckCircle, Clock, BookOpen, User } from 'lucide-react';

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, updateEnrolledCourses } = useContext(AuthContext);
  
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const { data } = await API.get(`/courses/${id}`);
        setCourse(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  const isEnrolled = user?.enrolledCourses?.includes(id);

  const handleEnroll = async () => {
    if (!user) {
      navigate('/login?redirect=/course/' + id);
      return;
    }
    
    if (course.price === 0) {
      // Simulate free enrollment by mocking a payment
      handlePayment();
    } else {
      // In a real app, this would redirect to Stripe checkout
      handlePayment();
    }
  };

  const handlePayment = async () => {
    setEnrolling(true);
    try {
      await API.post('/payments', { courseId: course._id });
      updateEnrolledCourses(course._id);
      navigate(`/dashboard`);
    } catch (error) {
      console.error('Payment/Enrollment error:', error);
      alert('Failed to enroll.');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;
  if (!course) return <div className="text-center py-20 text-xl font-medium">Course not found</div>;

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Course Header Bar */}
      <div className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 flex flex-col justify-center">
            <span className="text-primary-400 font-medium tracking-wide mb-2 uppercase text-sm">{course.category}</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 leading-tight">{course.title}</h1>
            <p className="text-lg text-gray-300 font-light max-w-2xl mb-6">{course.description}</p>
            
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300">
              <div className="flex items-center text-yellow-400 font-bold">
                <Star className="w-5 h-5 fill-current mr-1" />
                {course.rating || 'New'} <span className="text-gray-400 font-normal ml-1">({course.numReviews} ratings)</span>
              </div>
              <div className="flex items-center">
                <User className="w-4 h-4 mr-1 text-gray-400" />
                Created by <span className="font-semibold text-white ml-1">{course.instructor}</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1 text-gray-400" />
                Last updated {new Date(course.updatedAt).toLocaleDateString()}
              </div>
            </div>
          </div>
          
          {/* Action Card Floating */}
          <div className="lg:col-span-1 border border-gray-100 hidden lg:block relative">
             <div className="absolute -top-24 w-full bg-white rounded-2xl shadow-2xl overflow-hidden p-1 z-10">
               <img src={course.thumbnail} alt={course.title} className="w-full aspect-video rounded-xl object-cover mb-4" />
               <div className="px-6 pb-6 pt-2">
                 <div className="text-4xl font-extrabold text-gray-900 mb-6">
                    {course.price === 0 ? 'Free' : `$${course.price}`}
                 </div>
                 
                 {isEnrolled ? (
                   <button onClick={() => navigate('/dashboard')} className="btn btn-primary w-full py-4 text-lg font-bold shadow-lg shadow-primary-500/30">
                     Go to Course
                   </button>
                 ) : (
                   <button onClick={handleEnroll} disabled={enrolling} className="btn btn-primary w-full py-4 text-lg font-bold shadow-lg shadow-primary-500/30">
                     {enrolling ? 'Enrolling...' : (course.price === 0 ? 'Enroll for Free' : 'Buy Now')}
                   </button>
                 )}
                 
                 <div className="mt-6 space-y-3">
                   <p className="font-bold text-gray-900">This course includes:</p>
                   <ul className="text-sm text-gray-600 space-y-2">
                     <li className="flex items-center"><PlayCircle className="w-4 h-4 mr-2" /> {course.lessons.length} on-demand video lessons</li>
                     <li className="flex items-center"><BookOpen className="w-4 h-4 mr-2" /> Full lifetime access</li>
                     <li className="flex items-center"><Lock className="w-4 h-4 mr-2" /> Access on all devices</li>
                   </ul>
                 </div>
               </div>
             </div>
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Curriculum Section */}
        <div className="lg:col-span-2">
          
          {/* Mobile action button fallback */}
          <div className="lg:hidden bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
            <div className="text-3xl font-extrabold text-gray-900 mb-4">{course.price === 0 ? 'Free' : `$${course.price}`}</div>
            {isEnrolled ? (
               <button onClick={() => navigate('/dashboard')} className="btn btn-primary w-full py-3 text-lg font-bold">Go to Course</button>
             ) : (
               <button onClick={handleEnroll} disabled={enrolling} className="btn btn-primary w-full py-3 text-lg font-bold">
                 {enrolling ? 'Processing...' : 'Enroll Now'}
               </button>
             )}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
             Curriculum <span className="ml-3 text-sm font-medium bg-gray-200 text-gray-700 px-3 py-1 rounded-full">{course.lessons.length} lessons</span>
          </h2>
          
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            {course.lessons.map((lesson, idx) => (
              <div key={lesson._id} className={`p-5 flex items-start sm:items-center ${idx !== course.lessons.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <div className="mt-0.5 sm:mt-0 mr-4 flex-shrink-0">
                  {isEnrolled ? (
                    <PlayCircle className="w-6 h-6 text-primary-500" />
                  ) : (
                    <Lock className="w-5 h-5 text-gray-400" />
                  )}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-base">{idx + 1}. {lesson.title}</h4>
                  <p className="text-sm text-gray-500 hidden sm:block mt-1">{lesson.description}</p>
                </div>
              </div>
            ))}
            {course.lessons.length === 0 && (
               <div className="p-8 text-center text-gray-500">Coming soon</div>
            )}
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-6">Course Description</h2>
          <div className="prose prose-blue max-w-none text-gray-600 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
             <p className="whitespace-pre-line leading-relaxed">{course.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
