import React, { useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Mail, ShieldCheck } from 'lucide-react';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-64px)] py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-8">My Profile</h1>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100 rounded-bl-full -z-0 opacity-50"></div>
          
          <div className="w-32 h-32 bg-primary-600 rounded-full flex items-center justify-center border-4 border-white shadow-lg mb-6 md:mb-0 md:mr-8 z-10 shrink-0">
             <span className="text-5xl font-bold text-white uppercase">{user.name.charAt(0)}</span>
          </div>
          
          <div className="flex-1 w-full z-10">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
              <p className="text-gray-500 mt-1 capitalize text-sm font-medium bg-gray-100 inline-block px-3 py-1 rounded-full">{user.role}</p>
            </div>
            
            <div className="space-y-4 w-full">
              <div className="flex items-center text-gray-700 bg-gray-50 p-4 rounded-xl border border-gray-100 shadow-sm">
                <User className="w-5 h-5 mr-3 text-primary-600" />
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Full Name</p>
                  <p className="font-semibold text-gray-900">{user.name}</p>
                </div>
              </div>
              <div className="flex items-center text-gray-700 bg-gray-50 p-4 rounded-xl border border-gray-100 shadow-sm">
                <Mail className="w-5 h-5 mr-3 text-primary-600" />
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Email Address</p>
                  <p className="font-semibold text-gray-900">{user.email}</p>
                </div>
              </div>
              {user.role === 'admin' && (
                <div className="flex items-center text-gray-700 bg-gray-50 p-4 rounded-xl border border-gray-100 shadow-sm">
                  <ShieldCheck className="w-5 h-5 mr-3 text-red-600" />
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Admin Status</p>
                    <p className="font-semibold text-gray-900">Full Administrator Access</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
