import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Users, BookOpen, CreditCard, Lock, Plus, Trash2, Edit } from 'lucide-react';

const AdminPanel = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [payments, setPayments] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('courses');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/dashboard');
      return;
    }

    const fetchAdminData = async () => {
      try {
        const [coursesRes, paymentsRes, usersRes] = await Promise.all([
          API.get('/courses'),
          API.get('/payments'),
          API.get('/users')
        ]);
        setCourses(coursesRes.data);
        setPayments(paymentsRes.data);
        setUsers(usersRes.data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchAdminData();
  }, [user, navigate]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-64px)] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-4 border-b border-gray-200">
           <div>
             <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center">
               <Lock className="w-8 h-8 mr-3 text-red-600" /> Admin Dashboard
             </h1>
             <p className="mt-2 text-gray-600">Manage courses, users, and payments in one place.</p>
           </div>
           
           <div className="mt-6 md:mt-0 bg-white p-1 rounded-lg border border-gray-200 inline-flex shadow-sm">
             <button onClick={() => setActiveTab('courses')} className={`px-4 py-2 font-medium rounded-md text-sm transition-colors ${activeTab === 'courses' ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:text-gray-900 bg-white'}`}>Courses</button>
             <button onClick={() => setActiveTab('users')} className={`px-4 py-2 font-medium rounded-md text-sm transition-colors ${activeTab === 'users' ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:text-gray-900 bg-white'}`}>Users</button>
             <button onClick={() => setActiveTab('payments')} className={`px-4 py-2 font-medium rounded-md text-sm transition-colors ${activeTab === 'payments' ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:text-gray-900 bg-white'}`}>Payments</button>
           </div>
        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
           <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 border-l-4 border-l-primary-500">
             <div className="flex justify-between items-center mb-4">
                <p className="text-sm font-medium text-gray-500 truncate">Total Courses</p>
                <BookOpen className="w-5 h-5 text-gray-400" />
             </div>
             <p className="text-2xl font-bold text-gray-900">{courses.length}</p>
           </div>
           
           <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 border-l-4 border-l-blue-500">
             <div className="flex justify-between items-center mb-4">
                <p className="text-sm font-medium text-gray-500 truncate">Total Users</p>
                <Users className="w-5 h-5 text-gray-400" />
             </div>
             <p className="text-2xl font-bold text-gray-900">{users.length}</p>
           </div>

           <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 border-l-4 border-l-green-500">
             <div className="flex justify-between items-center mb-4">
                <p className="text-sm font-medium text-gray-500 truncate">Total Revenue</p>
                <CreditCard className="w-5 h-5 text-gray-400" />
             </div>
             <p className="text-2xl font-bold text-gray-900">
                ${payments.reduce((acc, obj) => {
                  const course = courses.find(c => c._id === obj.courseId);
                  return acc + (course ? course.price : 0);
                }, 0).toFixed(2)}
             </p>
           </div>
           
           <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 border-l-4 border-l-purple-500">
             <div className="flex justify-between items-center mb-4">
                <p className="text-sm font-medium text-gray-500 truncate">Total Sales</p>
                <Activity className="w-5 h-5 text-gray-400" />
             </div>
             <p className="text-2xl font-bold text-gray-900">{payments.length}</p>
           </div>
        </div>

        {/* Content Area */}
        <div className="bg-white shadow-sm rounded-xl border border-gray-200 overflow-hidden">
          {activeTab === 'courses' && (
            <div>
              <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                <h3 className="text-lg font-bold text-gray-900">Manage Courses</h3>
                <button className="btn btn-primary shadow-sm text-sm"><Plus className="w-4 h-4 mr-2"/> Add Course</button>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {courses.map(course => (
                      <tr key={course._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-16 flex-shrink-0">
                              <img className="h-10 w-16 rounded object-cover shadow-sm" src={course.thumbnail} alt="" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-bold text-gray-900">{course.title}</div>
                              <div className="text-sm text-gray-500">{course.instructor}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                             {course.price === 0 ? 'Free' : `$${course.price}`}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{course.category}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                          <button className="text-indigo-600 hover:text-indigo-900 p-2 hover:bg-indigo-50 rounded-full transition-colors"><Edit className="w-4 h-4"/></button>
                          <button className="text-red-600 hover:text-red-900 p-2 hover:bg-red-50 rounded-full transition-colors"><Trash2 className="w-4 h-4"/></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
             <div>
               <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h3 className="text-lg font-bold text-gray-900">Registered Users</h3>
               </div>
               <div className="overflow-x-auto">
                 <table className="min-w-full divide-y divide-gray-200">
                   <thead className="bg-gray-50">
                     <tr>
                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                     </tr>
                   </thead>
                   <tbody className="bg-white divide-y divide-gray-200">
                     {users.map((u) => (
                       <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                         <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{u.name}</td>
                         <td className="px-6 py-4 whitespace-nowrap text-gray-500">{u.email}</td>
                         <td className="px-6 py-4 whitespace-nowrap">
                           <span className={`px-2 inline-flex text-xs leading-5 font-medium rounded-full ${u.role === 'admin' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>{u.role}</span>
                         </td>
                         <td className="px-6 py-4 whitespace-nowrap text-gray-500 text-sm">{new Date(u.createdAt).toLocaleDateString()}</td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
             </div>
          )}

          {activeTab === 'payments' && (
             <div>
               <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h3 className="text-lg font-bold text-gray-900">Recent Payments</h3>
               </div>
               <div className="overflow-x-auto">
                 <table className="min-w-full divide-y divide-gray-200">
                   <thead className="bg-gray-50">
                     <tr>
                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                     </tr>
                   </thead>
                   <tbody className="bg-white divide-y divide-gray-200">
                     {payments.map((p) => (
                       <tr key={p._id} className="hover:bg-gray-50 transition-colors">
                         <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{p._id}</td>
                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{p.userId?.name || 'Unknown'}</td>
                         <td className="px-6 py-4 whitespace-nowrap">
                           <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">{p.paymentStatus}</span>
                         </td>
                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(p.createdAt).toLocaleDateString()}</td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
             </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
