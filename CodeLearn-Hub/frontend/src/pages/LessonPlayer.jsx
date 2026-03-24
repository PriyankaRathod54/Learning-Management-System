import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { CheckCircle, PlayCircle, ArrowLeft, ArrowRight, Menu } from 'lucide-react';

const LessonPlayer = () => {
  const { id } = useParams(); // this is the course ID actually, I should fetch course and its lessons.
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [course, setCourse] = useState(null);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [completedLessons, setCompletedLessons] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (user && !user.enrolledCourses.includes(id)) {
      navigate(`/course/${id}`);
      return;
    }

    const fetchCourse = async () => {
      try {
        const { data } = await API.get(`/courses/${id}`);
        setCourse(data);
        
        // Load completed lessons from local storage or user profile
        const storedProgress = localStorage.getItem(`progress_${id}`);
        if(storedProgress) {
           setCompletedLessons(JSON.parse(storedProgress));
        }

        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id, user, navigate]);

  const handleLessonChange = (index) => {
    setCurrentLessonIndex(index);
    if(window.innerWidth < 1024) {
       setSidebarOpen(false);
    }
  };

  const markCompleted = () => {
    const lessonId = course.lessons[currentLessonIndex]._id;
    let newCompleted = [...completedLessons];
    
    if (!newCompleted.includes(lessonId)) {
        newCompleted.push(lessonId);
        setCompletedLessons(newCompleted);
        localStorage.setItem(`progress_${id}`, JSON.stringify(newCompleted));
    }
    
    // Auto-advance if not last
    if (currentLessonIndex < course.lessons.length - 1) {
        setCurrentLessonIndex(prev => prev + 1);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;

  const currentLesson = course?.lessons[currentLessonIndex];
  
  const progressPercentage = course.lessons.length > 0 ? Math.round((completedLessons.length / course.lessons.length) * 100) : 0;

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] bg-black overflow-hidden relative">
      {/* Top Header */}
      <div className="bg-gray-900 border-b border-gray-800 text-white p-4 flex items-center justify-between z-20 shrink-0">
        <div className="flex items-center space-x-4">
          <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-gray-800 rounded-full transition-colors" title="Back to Dashboard">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-bold text-lg hidden sm:block truncate max-w-md">{course.title}</h1>
            <p className="text-xs text-gray-400">Lesson {currentLessonIndex + 1} of {course.lessons.length}</p>
          </div>
        </div>
        <div className="flex items-center space-x-6">
          <div className="hidden sm:flex items-center space-x-3 bg-gray-800 px-3 py-1.5 rounded-full">
            <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
            </div>
            <span className="text-xs font-medium text-gray-300">{progressPercentage}%</span>
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 bg-gray-800 hover:bg-gray-700 rounded-md transition-colors flex items-center shadow-md">
            <Menu className="w-5 h-5 sm:mr-2" />
            <span className="hidden sm:inline font-medium text-sm">Curriculum</span>
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Main Video Area */}
        <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'lg:mr-80' : ''}`}>
           {currentLesson ? (
             <div className="flex-1 flex flex-col bg-gray-950 overflow-y-auto">
               <div className="w-full bg-black aspect-video max-h-[70vh] flex items-center justify-center">
                 <iframe 
                   className="w-full h-full shadow-2xl" 
                   src={currentLesson.videoUrl} 
                   title={currentLesson.title} 
                   frameBorder="0" 
                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                   allowFullScreen
                 ></iframe>
               </div>
               
               <div className="p-6 sm:p-10 max-w-4xl mx-auto w-full text-white">
                 <div className="flex items-start justify-between mb-6 flex-col sm:flex-row sm:items-center">
                   <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-0 leading-tight">{currentLesson.title}</h2>
                   <button 
                     onClick={markCompleted}
                     className={`btn whitespace-nowrap px-6 py-3 font-bold shadow-lg flex items-center ${completedLessons.includes(currentLesson._id) ? 'bg-green-600/20 text-green-400 border border-green-600/50 hover:bg-green-600/30' : 'btn-primary'}`}
                   >
                     {completedLessons.includes(currentLesson._id) ? (
                       <><CheckCircle className="w-5 h-5 mr-2" /> Completed</>
                     ) : (
                       'Mark as Completed'
                     )}
                   </button>
                 </div>
                 
                 <div className="prose prose-invert max-w-none text-gray-300 bg-gray-900/50 p-6 rounded-xl border border-gray-800">
                    <p className="whitespace-pre-line text-lg leading-relaxed font-light">{currentLesson.description}</p>
                 </div>
                 
                 <div className="mt-8 flex justify-between">
                    <button 
                      onClick={() => setCurrentLessonIndex(prev => prev - 1)}
                      disabled={currentLessonIndex === 0}
                      className="btn bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-50 flex items-center transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" /> Previous
                    </button>
                    <button 
                      onClick={() => setCurrentLessonIndex(prev => prev + 1)}
                      disabled={currentLessonIndex === course.lessons.length - 1}
                      className="btn bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-50 flex items-center transition-colors"
                    >
                      Next <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                 </div>
               </div>
             </div>
           ) : (
             <div className="flex-1 flex items-center justify-center text-white bg-gray-950">
               <div className="text-center">
                 <PlayCircle className="w-16 h-16 text-gray-700 mx-auto mb-4" />
                 <p className="text-xl text-gray-500 font-medium">No lessons available for this course yet.</p>
               </div>
             </div>
           )}
        </div>

        {/* Sidebar */}
        <div className={`absolute top-0 right-0 h-full w-80 bg-gray-900 border-l border-gray-800 flex flex-col transform transition-transform duration-300 z-10 ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
           <div className="p-5 border-b border-gray-800 bg-gray-900 shrink-0 sticky top-0">
             <h3 className="font-bold text-white text-lg flex items-center">
                Course Content
             </h3>
             <p className="text-sm text-gray-400 mt-1">{completedLessons.length} / {course.lessons.length} completed</p>
           </div>
           
           <div className="flex-1 overflow-y-auto no-scrollbar">
             {course.lessons.map((lesson, idx) => {
               const isActive = currentLessonIndex === idx;
               const isCompleted = completedLessons.includes(lesson._id);
               
               return (
                 <button
                   key={lesson._id}
                   onClick={() => handleLessonChange(idx)}
                   className={`w-full text-left p-4 focus:outline-none transition-colors border-b border-gray-800/50 flex group hover:bg-gray-800/80 ${isActive ? 'bg-gray-800 border-l-4 border-l-primary-500 pl-3' : 'pl-4'}`}
                 >
                   <div className="mt-1 mr-3 flex-shrink-0">
                     {isCompleted ? (
                       <CheckCircle className="w-5 h-5 text-green-500" />
                     ) : isActive ? (
                       <PlayCircle className="w-5 h-5 text-primary-500" />
                     ) : (
                       <div className="w-5 h-5 rounded-full border-2 border-gray-600 group-hover:border-gray-500 transition-colors"></div>
                     )}
                   </div>
                   <div>
                     <span className={`text-sm font-medium leading-snug ${isActive ? 'text-white' : 'text-gray-300 group-hover:text-white transition-colors'}`}>
                       {idx + 1}. {lesson.title}
                     </span>
                     <div className="text-xs text-gray-500 mt-1.5 flex items-center">
                       <PlayCircle className="w-3 h-3 mr-1" /> Video
                     </div>
                   </div>
                 </button>
               )
             })}
           </div>
        </div>
        
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div 
            className="lg:hidden absolute inset-0 bg-black/60 backdrop-blur-sm z-0"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}
      </div>
    </div>
  );
};

export default LessonPlayer;
