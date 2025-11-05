import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiHome, FiPackage, FiUsers, FiShoppingBag, FiLogOut, FiMoon, FiSun, FiBarChart2, FiMessageSquare } from 'react-icons/fi';
import { logout } from '../../redux/slices/authSlice';

const AdminNavbar = ({ darkMode, toggleDarkMode }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem('adminDarkMode');
    navigate('/admin/login', { replace: true });
  };

  return (
    <nav className={`sticky top-0 z-50 shadow-lg transition-colors duration-300 ${darkMode ? 'bg-gray-800 border-b-2 border-blue-700' : 'bg-white border-b-2 border-blue-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/admin" className="flex items-center space-x-2">
            <div className={`p-2 rounded-lg ${darkMode ? 'bg-blue-900' : 'bg-blue-600'}`}>
              <FiBarChart2 className="text-white text-xl" />
            </div>
            <span className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Admin Panel
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              to="/admin"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'}`}
            >
              <FiHome size={18} />
              <span>Dashboard</span>
            </Link>
            
            <Link
              to="/admin/products"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'}`}
            >
              <FiShoppingBag size={18} />
              <span>Products</span>
            </Link>
            
            <Link
              to="/admin/orders"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'}`}
            >
              <FiPackage size={18} />
              <span>Orders</span>
            </Link>
            
            <Link
              to="/admin/users"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'}`}
            >
              <FiUsers size={18} />
              <span>Users</span>
            </Link>

            <Link
              to="/admin/messages"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'}`}
            >
              <FiMessageSquare size={18} />
              <span>Messages</span>
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-3">
            {/* User Info */}
            <div className={`hidden md:block text-right mr-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              <p className="text-sm font-medium">{user?.name || 'Admin'}</p>
              <p className="text-xs opacity-75">{user?.email}</p>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-colors ${darkMode ? 'bg-blue-900 text-blue-200 hover:bg-blue-800' : 'bg-blue-100 text-blue-600 hover:bg-blue-200'}`}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${darkMode ? 'bg-red-900 text-red-200 hover:bg-red-800' : 'bg-red-600 text-white hover:bg-red-700'}`}
            >
              <FiLogOut size={18} />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-4 space-y-2">
          <Link
            to="/admin"
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-blue-50'}`}
          >
            <FiHome size={18} />
            <span>Dashboard</span>
          </Link>
          
          <Link
            to="/admin/products"
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-blue-50'}`}
          >
            <FiShoppingBag size={18} />
            <span>Products</span>
          </Link>
          
          <Link
            to="/admin/orders"
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-blue-50'}`}
          >
            <FiPackage size={18} />
            <span>Orders</span>
          </Link>
          
          <Link
            to="/admin/users"
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-blue-50'}`}
          >
            <FiUsers size={18} />
            <span>Users</span>
          </Link>

          <Link
            to="/admin/messages"
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-blue-50'}`}
          >
            <FiMessageSquare size={18} />
            <span>Messages</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;
