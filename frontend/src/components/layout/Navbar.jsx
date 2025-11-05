import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FiShoppingCart, FiHeart, FiUser, FiMenu, FiSearch, FiX, FiMoon, FiSun } from 'react-icons/fi';
import { logout } from '../../redux/slices/authSlice';
import { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';

const Navbar = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { darkMode, toggleDarkMode } = useTheme();

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/shop?search=${searchQuery}`;
    }
  };

  const cartItemsCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className={`shadow-md sticky top-0 z-50 transition-colors duration-300 ${darkMode ? 'bg-gray-800 border-b-2 border-blue-700' : 'bg-white border-b-2 border-blue-100'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className={`text-2xl font-bold transition-colors ${darkMode ? 'text-blue-400' : 'text-primary-600'}`}>ShopHub</span>
          </Link>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 transition-colors ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500' : 'bg-white border-gray-300 text-gray-900 focus:ring-primary-500 focus:border-primary-500'}`}
              />
              <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <FiSearch className={darkMode ? 'text-gray-400' : 'text-gray-400'} />
              </button>
            </div>
          </form>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/shop" className={`transition ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-primary-600'}`}>
              Shop
            </Link>
            <Link to="/about" className={`transition ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-primary-600'}`}>
              About
            </Link>
            <Link to="/contact" className={`transition ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-primary-600'}`}>
              Contact
            </Link>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-colors ${darkMode ? 'bg-blue-900 text-blue-200 hover:bg-blue-800' : 'bg-blue-100 text-blue-600 hover:bg-blue-200'}`}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>

            {/* Cart */}
            <Link to="/cart" className={`relative transition ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-primary-600'}`}>
              <FiShoppingCart size={24} />
              {cartItemsCount > 0 && (
                <span className={`absolute -top-2 -right-2 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center ${darkMode ? 'bg-blue-600' : 'bg-red-500'}`}>
                  {cartItemsCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {user ? (
              <div className="relative group">
                <button className={`flex items-center space-x-2 transition ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-primary-600'}`}>
                  <FiUser size={24} />
                  <span className="hidden lg:block">{user.name}</span>
                </button>
                <div className={`absolute right-0 mt-2 w-48 rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all ${darkMode ? 'bg-gray-700' : 'bg-white'}`}>
                  <Link to="/profile" className={`block px-4 py-2 transition ${darkMode ? 'text-gray-300 hover:bg-gray-600' : 'text-gray-700 hover:bg-gray-100'}`}>
                    Profile
                  </Link>
                  <Link to="/orders" className={`block px-4 py-2 transition ${darkMode ? 'text-gray-300 hover:bg-gray-600' : 'text-gray-700 hover:bg-gray-100'}`}>
                    My Orders
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" className={`block px-4 py-2 transition ${darkMode ? 'text-gray-300 hover:bg-gray-600' : 'text-gray-700 hover:bg-gray-100'}`}>
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className={`block w-full text-left px-4 py-2 transition ${darkMode ? 'text-gray-300 hover:bg-gray-600' : 'text-gray-700 hover:bg-gray-100'}`}
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className={`px-4 py-2 rounded-lg font-semibold transition-colors ${darkMode ? 'bg-blue-900 text-white hover:bg-blue-800' : 'bg-primary-600 text-white hover:bg-primary-700'}`}>
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className={`md:hidden py-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <form onSubmit={handleSearch} className="mb-4">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full px-4 py-2 border-2 rounded-lg transition-colors ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900'}`}
              />
            </form>
            
            {/* Dark Mode Toggle - Mobile */}
            <div className="flex items-center justify-between py-2 mb-2">
              <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Dark Mode</span>
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-lg transition-colors ${darkMode ? 'bg-blue-900 text-blue-200' : 'bg-blue-100 text-blue-600'}`}
              >
                {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
              </button>
            </div>
            
            <Link to="/shop" className={`block py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Shop</Link>
            <Link to="/about" className={`block py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>About</Link>
            <Link to="/contact" className={`block py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Contact</Link>
            <Link to="/cart" className={`block py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Cart ({cartItemsCount})</Link>
            {user ? (
              <>
                <Link to="/profile" className={`block py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Profile</Link>
                <Link to="/orders" className={`block py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>My Orders</Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className={`block py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Admin</Link>
                )}
                <button onClick={handleLogout} className={`block py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Logout</button>
              </>
            ) : (
              <Link to="/login" className={`block py-2 font-medium ${darkMode ? 'text-blue-400' : 'text-primary-600'}`}>Login</Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
