import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { PlayCircle, Trophy, BookOpen, Clock, Activity, ArrowRight } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchDashboardData = async () => {
      try {
        const { data } = await API.get('/users/profile');
        setEnrolledCourses(data.enrolledCourses);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [user, navigate]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-64px)] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center">
              Welcome back, {user?.name.split(' ')[0]} 👋
            </h1>
            <p className="mt-2 text-gray-600 text-lg">Let's continue your learning journey.</p>
          </div>
          <Link to="/courses" className="mt-4 md:mt-0 btn btn-secondary flex items-center border border-gray-200">
            Browse more courses <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center transform transition-transform hover:-translate-y-1">
             <div className="p-4 bg-primary-50 rounded-xl mr-5">
               <BookOpen className="w-8 h-8 text-primary-600" />
             </div>
             <div>
               <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-1">Enrolled Courses</p>
               <h3 className="text-3xl font-extrabold text-gray-900">{enrolledCourses.length}</h3>
             </div>
           </div>
           
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center transform transition-transform hover:-translate-y-1">
             <div className="p-4 bg-green-50 rounded-xl mr-5">
               <Trophy className="w-8 h-8 text-green-600" />
             </div>
             <div>
               <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-1">Certificates Earned</p>
               <h3 className="text-3xl font-extrabold text-gray-900">0</h3>
             </div>
           </div>

           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center transform transition-transform hover:-translate-y-1">
             <div className="p-4 bg-orange-50 rounded-xl mr-5">
               <Activity className="w-8 h-8 text-orange-600" />
             </div>
             <div>
               <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-1">Learning Streak</p>
               <h3 className="text-3xl font-extrabold text-gray-900">1 Day</h3>
             </div>
           </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <Clock className="w-6 h-6 mr-2 text-primary-600" /> My Learning Hub
        </h2>
        
        {enrolledCourses.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100 border-dashed">
             <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-10 h-10 text-gray-400" />
             </div>
             <h3 className="text-xl font-bold text-gray-900 mb-3">You haven't enrolled in any courses yet</h3>
             <p className="text-gray-500 mb-8 max-w-md mx-auto">Explore our catalog of premium courses and start building your skills today.</p>
             <Link to="/courses" className="btn btn-primary px-8 py-3 text-lg font-bold shadow-md shadow-primary-500/20">
               Explore Catalog
             </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-0">
             {enrolledCourses.map(course => {
               // Calculate mock progress reading from localStorage
               const storedProgress = localStorage.getItem(`progress_${course._id}`);
               let completedCount = 0;
               if(storedProgress) {
                  completedCount = JSON.parse(storedProgress).length;
               }
               
               // Safely default to 1 if lessons length is 0 to avoid NaN
               const totalLessons = course.lessons?.length || 1; 
               const percent = Math.round((completedCount / totalLessons) * 100);

               return (
                 <div key={course._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-md transition-shadow">
                   <div className="flex flex-col sm:flex-row h-full">
                     <div className="w-full sm:w-2/5 aspect-video sm:aspect-auto overflow-hidden relative">
                       <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                       <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                     </div>
                     <div className="w-full sm:w-3/5 p-6 flex flex-col justify-center h-full">
                       <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 leading-tight group-hover:text-primary-600 transition-colors">{course.title}</h3>
                       <p className="text-sm text-gray-500 mb-4">{course.instructor}</p>
                       
                       <div className="mt-auto">
                         <div className="flex justify-between text-sm mb-2 font-medium">
                           <span className={percent === 100 ? 'text-green-600' : 'text-primary-600'}>
                              {percent === 100 ? 'Completed' : `${percent}% tracking`}
                           </span>
                           <span className="text-gray-500">{completedCount}/{totalLessons} Lessons</span>
                         </div>
                         <div className="w-full bg-gray-100 rounded-full h-2.5 mb-5 overflow-hidden">
                           <div className={`h-2.5 rounded-full transition-all duration-1000 ${percent === 100 ? 'bg-green-500' : 'bg-primary-500'}`} style={{ width: `${percent}%` }}></div>
                         </div>
                         <Link 
                           to={`/lesson/${course._id}`} 
                           className="btn w-full justify-center flex items-center font-bold bg-gray-50 text-gray-900 border border-gray-200 hover:bg-white hover:border-gray-300 hover:shadow-sm"
                         >
                           <PlayCircle className="w-5 h-5 mr-2 text-primary-600" /> {percent === 0 ? 'Start Course' : percent === 100 ? 'Review Course' : 'Resume Learning'}
                         </Link>
                       </div>
                     </div>
                   </div>
                 </div>
               )
             })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
