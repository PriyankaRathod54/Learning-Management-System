import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { BookOpen, UserCircle, LogOut, Layout } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-primary-600" />
              <span className="font-bold text-xl text-gray-900 tracking-tight">CodeLearn<span className="text-primary-600">Hub</span></span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-6">
            <Link to="/courses" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Catalog</Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/dashboard" className="flex items-center text-gray-600 hover:text-primary-600 font-medium transition-colors border border-gray-200 px-3 py-1.5 rounded-md hover:bg-gray-50">
                  <Layout className="h-5 w-5 mr-1.5" />
                  <span>Dashboard</span>
                </Link>
                <Link to="/profile" className="flex items-center text-gray-600 hover:text-primary-600 transition-colors">
                  <UserCircle className="h-6 w-6" />
                </Link>
                {user.role === 'admin' && (
                   <Link to="/admin" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Admin</Link>
                )}
                <button onClick={handleLogout} className="text-gray-600 hover:text-red-600">
                  <span className="sr-only">Logout</span>
                  <LogOut className="h-6 w-6" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Log in</Link>
                <Link to="/register" className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 font-medium shadow-sm transition-colors">Sign up</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
