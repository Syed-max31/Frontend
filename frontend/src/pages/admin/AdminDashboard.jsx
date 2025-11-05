import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import AdminNavbar from '../../components/layout/AdminNavbar';
import { FiUsers, FiShoppingBag, FiPackage, FiDollarSign, FiTrendingUp } from 'react-icons/fi';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [localUser, setLocalUser] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('adminDarkMode') === 'true';
  });

  useEffect(() => {
    // Check Redux state first, then localStorage
    const storedUser = JSON.parse(localStorage.getItem('user'));
    const currentUser = user || storedUser;
    
    setLocalUser(currentUser);
    
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/admin/login', { replace: true });
      return;
    }

    fetchDashboardStats();
  }, [user, navigate]);

  useEffect(() => {
    localStorage.setItem('adminDarkMode', darkMode);
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const fetchDashboardStats = async () => {
    try {
      const { data } = await api.get('/admin/dashboard');
      setStats(data);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  const statCards = [
    {
      title: 'Total Users',
      value: stats?.totalUsers || 0,
      icon: FiUsers,
      color: darkMode ? 'bg-blue-900' : 'bg-blue-600',
      textColor: 'text-white'
    },
    {
      title: 'Total Products',
      value: stats?.totalProducts || 0,
      icon: FiShoppingBag,
      color: darkMode ? 'bg-blue-800' : 'bg-blue-500',
      textColor: 'text-white'
    },
    {
      title: 'Total Orders',
      value: stats?.totalOrders || 0,
      icon: FiPackage,
      color: darkMode ? 'bg-blue-700' : 'bg-blue-400',
      textColor: 'text-white'
    },
    {
      title: 'Total Revenue',
      value: `$${(stats?.totalRevenue || 0).toFixed(2)}`,
      icon: FiDollarSign,
      color: darkMode ? 'bg-blue-950' : 'bg-blue-700',
      textColor: 'text-white'
    }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <AdminNavbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Dashboard Overview</h1>
          <p className={`mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Welcome back, {localUser?.name || 'Admin'}!</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <div key={index} className={`rounded-lg shadow-lg p-6 hover:shadow-xl transition-all duration-300 border-2 ${darkMode ? 'bg-gray-800 border-blue-700' : 'bg-white border-blue-200'}`}>
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <stat.icon className={stat.textColor} size={24} />
                </div>
                <FiTrendingUp className={darkMode ? 'text-blue-400' : 'text-blue-600'} />
              </div>
              <h3 className={`text-sm font-medium mb-1 uppercase tracking-wide ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.title}</h3>
              <p className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Recent Orders */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className={`rounded-lg shadow-lg p-6 border-2 ${darkMode ? 'bg-gray-800 border-blue-700' : 'bg-white border-blue-200'}`}>
            <h2 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Recent Orders</h2>
            {stats?.recentOrders && stats.recentOrders.length > 0 ? (
              <div className="space-y-3">
                {stats.recentOrders.map((order) => (
                  <div key={order.id} className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${darkMode ? 'bg-gray-700 border-gray-600 hover:bg-gray-650' : 'bg-blue-50 border-blue-200 hover:bg-blue-100'}`}>
                    <div>
                      <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>Order #{order.id}</p>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{order.user?.name}</p>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        ${parseFloat(order.totalPrice).toFixed(2)}
                      </p>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        order.orderStatus === 'delivered' ? (darkMode ? 'bg-blue-900 text-blue-200' : 'bg-blue-600 text-white') :
                        order.orderStatus === 'shipped' ? (darkMode ? 'bg-blue-800 text-blue-300' : 'bg-blue-500 text-white') :
                        (darkMode ? 'bg-gray-600 text-gray-200' : 'bg-gray-400 text-white')
                      }`}>
                        {order.orderStatus}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className={`text-center py-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No recent orders</p>
            )}
          </div>

          {/* Low Stock Products */}
          <div className={`rounded-lg shadow-lg p-6 border-2 ${darkMode ? 'bg-gray-800 border-blue-700' : 'bg-white border-blue-200'}`}>
            <h2 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Low Stock Alert</h2>
            {stats?.lowStockProducts && stats.lowStockProducts.length > 0 ? (
              <div className="space-y-3">
                {stats.lowStockProducts.map((product) => (
                  <div key={product.id} className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${darkMode ? 'bg-gray-700 border-gray-600 hover:bg-gray-650' : 'bg-blue-50 border-blue-200 hover:bg-blue-100'}`}>
                    <div className="flex-1">
                      <p className={`font-medium line-clamp-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{product.name}</p>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{product.category}</p>
                    </div>
                    <div className="text-right">
                      <span className={`font-bold px-3 py-1 rounded border-2 ${darkMode ? 'text-blue-300 bg-gray-800 border-blue-600' : 'text-blue-700 bg-white border-blue-600'}`}>
                        {product.stock} left
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className={`text-center py-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>All products have sufficient stock</p>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className={`mt-8 rounded-lg shadow-lg p-6 border-2 ${darkMode ? 'bg-gray-800 border-blue-700' : 'bg-white border-blue-200'}`}>
          <h2 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className={`font-semibold text-sm py-3 px-4 rounded-lg transition-colors ${darkMode ? 'bg-blue-900 text-white hover:bg-blue-800' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
              Add Product
            </button>
            <button className={`font-semibold text-sm py-3 px-4 rounded-lg border-2 transition-colors ${darkMode ? 'bg-gray-700 text-white border-blue-600 hover:bg-gray-650' : 'bg-white text-blue-600 border-blue-600 hover:bg-blue-50'}`}>
              View All Orders
            </button>
            <button className={`font-semibold text-sm py-3 px-4 rounded-lg border-2 transition-colors ${darkMode ? 'bg-gray-700 text-white border-blue-600 hover:bg-gray-650' : 'bg-white text-blue-600 border-blue-600 hover:bg-blue-50'}`}>
              Manage Users
            </button>
            <button className={`font-semibold text-sm py-3 px-4 rounded-lg border-2 transition-colors ${darkMode ? 'bg-gray-700 text-white border-blue-600 hover:bg-gray-650' : 'bg-white text-blue-600 border-blue-600 hover:bg-blue-50'}`}>
              View Reports
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
