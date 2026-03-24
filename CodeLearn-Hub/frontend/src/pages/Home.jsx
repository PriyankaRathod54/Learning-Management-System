import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import CourseCard from '../components/CourseCard';
import { ArrowRight, Code, Shield, Brain, Terminal, Star } from 'lucide-react';

const Home = () => {
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data } = await API.get('/courses');
        setFeaturedCourses(data.slice(0, 3)); // show top 3
        setLoading(false);
      } catch (error) {
        console.error('Error fetching courses', error);
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gray-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-primary-900/40 blur-3xl rounded-full transform rotate-12 outline-none"></div>
          <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-blue-900/40 blur-3xl rounded-full transform -rotate-12 outline-none"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-24 lg:py-32 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            Master the Art of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary-500">Computer Science</span>
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-gray-300 max-w-3xl font-light mb-10">
            Join thousands of students learning modern programming, data structures, and web development through interactive HD video lessons.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/courses" className="btn btn-primary text-lg px-8 py-3 rounded-full flex items-center justify-center transform hover:scale-105 transition-transform shadow-xl shadow-primary-500/30">
              Explore Courses
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link to="/register" className="btn bg-white/10 text-white border border-white/20 hover:bg-white/20 text-lg px-8 py-3 rounded-full flex items-center justify-center backdrop-blur-sm transition-all focus:ring-0">
              Start for Free
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Featured Courses</h2>
              <p className="mt-2 text-gray-600">Hand-picked premium content to accelerate your career.</p>
            </div>
            <Link to="/courses" className="hidden sm:flex text-primary-600 font-semibold items-center hover:text-primary-700">
              View All <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center h-48">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCourses.map(course => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12 tracking-tight">Top Learning Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <CategoryCard icon={<Terminal className="w-8 h-8 text-blue-600" />} title="Programming" count="12 Courses" to="/courses?category=Computer%20Science" color="bg-blue-50" />
            <CategoryCard icon={<Code className="w-8 h-8 text-primary-600" />} title="Web Development" count="8 Courses" to="/courses?category=Web%20Development" color="bg-primary-50" />
            <CategoryCard icon={<Brain className="w-8 h-8 text-purple-600" />} title="Data Science" count="5 Courses" to="/courses?category=Data%20Science" color="bg-purple-50" />
            <CategoryCard icon={<Shield className="w-8 h-8 text-green-600" />} title="Cybersecurity" count="3 Courses" to="/courses?category=Cybersecurity" color="bg-green-50" />
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-20 bg-primary-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl font-bold mb-10 tracking-tight">What our students say</h2>
          <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
            <div className="text-yellow-400 flex justify-center mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
            </div>
            <p className="text-xl md:text-2xl font-medium leading-relaxed mb-6">
              "CodeLearn Hub transformed my career. The structured lessons and hands-on video tutorials are miles ahead of anything else online. I landed my first dev job within 6 months!"
            </p>
            <div className="flex items-center justify-center space-x-3">
              <div className="w-12 h-12 bg-primary-400 rounded-full flex items-center justify-center font-bold text-xl text-primary-900">S</div>
              <div className="text-left">
                <div className="font-bold">Sarah Jenkins</div>
                <div className="text-sm text-primary-200">Software Engineer @ TechCorp</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const CategoryCard = ({ icon, title, count, to, color }) => (
  <Link to={to} className="group flex items-center p-6 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-1">
    <div className={`p-4 rounded-xl ${color} mr-4 transition-transform group-hover:scale-110`}>
      {icon}
    </div>
    <div>
      <h3 className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{title}</h3>
      <p className="text-sm text-gray-500 mt-1">{count}</p>
    </div>
  </Link>
);

export default Home;
