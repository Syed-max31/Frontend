import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiPackage, FiTruck, FiMapPin, FiCheckCircle, FiSearch } from 'react-icons/fi';
import { useTheme } from '../contexts/ThemeContext';

const TrackOrder = () => {
  const { user } = useSelector((state) => state.auth);
  const { darkMode } = useTheme();
  const [trackingNumber, setTrackingNumber] = useState('');
  const [orderEmail, setOrderEmail] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrackOrder = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate tracking lookup (replace with actual API call)
    setTimeout(() => {
      if (trackingNumber && orderEmail) {
        // Mock tracking data
        setTrackingResult({
          orderNumber: trackingNumber,
          status: 'in_transit',
          estimatedDelivery: 'Dec 25, 2024',
          carrier: 'FedEx',
          trackingNumber: 'FDX' + trackingNumber,
          currentLocation: 'Chicago, IL',
          timeline: [
            {
              status: 'Order Placed',
              date: 'Dec 20, 2024 10:30 AM',
              location: 'Online',
              completed: true
            },
            {
              status: 'Order Processed',
              date: 'Dec 20, 2024 2:15 PM',
              location: 'Warehouse, New York',
              completed: true
            },
            {
              status: 'Shipped',
              date: 'Dec 21, 2024 9:00 AM',
              location: 'New York, NY',
              completed: true
            },
            {
              status: 'In Transit',
              date: 'Dec 22, 2024 6:45 PM',
              location: 'Chicago, IL',
              completed: true
            },
            {
              status: 'Out for Delivery',
              date: 'Pending',
              location: 'Your City',
              completed: false
            },
            {
              status: 'Delivered',
              date: 'Pending',
              location: 'Your Address',
              completed: false
            }
          ]
        });
      } else {
        setError('Please enter both tracking number and email address.');
      }
      setLoading(false);
    }, 1500);
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'order placed':
      case 'order processed':
        return <FiPackage className="text-2xl" />;
      case 'shipped':
      case 'in transit':
        return <FiTruck className="text-2xl" />;
      case 'out for delivery':
        return <FiMapPin className="text-2xl" />;
      case 'delivered':
        return <FiCheckCircle className="text-2xl" />;
      default:
        return <FiPackage className="text-2xl" />;
    }
  };
  
  const getStatusColor = (status, darkMode) => {
    switch (status.toLowerCase()) {
      case 'processing':
        return darkMode ? 'bg-yellow-900/30 text-yellow-300' : 'bg-yellow-100 text-yellow-800';
      case 'shipped':
        return darkMode ? 'bg-blue-900/30 text-blue-300' : 'bg-blue-100 text-blue-800';
      case 'delivered':
        return darkMode ? 'bg-green-900/30 text-green-300' : 'bg-green-100 text-green-800';
      case 'cancelled':
        return darkMode ? 'bg-red-900/30 text-red-300' : 'bg-red-100 text-red-800';
      default:
        return darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className={`min-h-screen py-12 transition-colors ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className={`text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Track Your Order</h1>
          <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Enter your tracking number and email to check your order status
          </p>
        </div>

        {/* Tracking Form */}
        <div className={`rounded-lg shadow-md p-8 mb-8 transition-colors ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <form onSubmit={handleTrackOrder} className="space-y-6">
            <div>
              <label htmlFor="trackingNumber" className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Order Number or Tracking Number
              </label>
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  id="trackingNumber"
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  placeholder="e.g., ORD123456 or FDX987654321"
                  className={`pl-10 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors ${
                    darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="orderEmail" className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Email Address
              </label>
              <input
                id="orderEmail"
                type="email"
                value={orderEmail}
                onChange={(e) => setOrderEmail(e.target.value)}
                placeholder="email@example.com"
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors ${
                  darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900'
                }`}
                required
              />
            </div>

            {error && (
              <div className={`border rounded-lg p-4 ${darkMode ? 'bg-red-900/20 border-red-700 text-red-400' : 'bg-red-50 border-red-200 text-red-700'}`}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full btn-primary disabled:opacity-50 ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
            >
              {loading ? 'Tracking...' : 'Track Order'}
            </button>
          </form>

          {user && (
            <div className={`mt-6 pt-6 border-t text-center transition-colors ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <p className={`mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Already have an account?</p>
              <Link to="/orders" className={`font-medium underline ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-primary-600 hover:text-primary-700'}`}>
                View all your orders
              </Link>
            </div>
          )}
        </div>

        {/* Tracking Results */}
        {trackingResult && (
          <div className={`rounded-lg shadow-md p-8 transition-colors ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            {/* Order Summary */}
            <div className={`border-b pb-6 mb-6 transition-colors ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Tracking Details</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className={`text-sm mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Order Number</p>
                  <p className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{trackingResult.orderNumber}</p>
                </div>
                <div>
                  <p className={`text-sm mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Tracking Number</p>
                  <p className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{trackingResult.trackingNumber}</p>
                </div>
                <div>
                  <p className={`text-sm mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Carrier</p>
                  <p className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{trackingResult.carrier}</p>
                </div>
                <div>
                  <p className={`text-sm mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Estimated Delivery</p>
                  <p className="text-lg font-semibold text-primary-600">{trackingResult.estimatedDelivery}</p>
                </div>
              </div>
            </div>

            {/* Current Status */}
            <div className={`rounded-lg p-6 mb-8 transition-colors ${darkMode ? 'bg-primary-900/20 border border-primary-700' : 'bg-primary-50 border border-primary-200'}`}>
              <div className="flex items-center">
                <FiTruck className={`text-4xl mr-4 ${darkMode ? 'text-primary-400' : 'text-primary-600'}`} />
                <div>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Current Status</p>
                  <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>In Transit</p>
                  <p className={`mt-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Currently at: {trackingResult.currentLocation}</p>
                </div>
              </div>
            </div>

            {/* Tracking Timeline */}
            <div>
              <h3 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Shipping Timeline</h3>
              <div className="space-y-6">
                {trackingResult.timeline.map((event, index) => (
                  <div key={index} className="flex items-start">
                    {/* Timeline Line */}
                    <div className="flex flex-col items-center mr-4">
                      <div className={`rounded-full p-3 ${event.completed ? 'bg-primary-600 text-white' : darkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-200 text-gray-400'}`}>
                        {getStatusIcon(event.status)}
                      </div>
                      {index < trackingResult.timeline.length - 1 && (
                        <div className={`w-0.5 h-16 ${event.completed ? 'bg-primary-600' : darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
                      )}
                    </div>

                    {/* Event Details */}
                    <div className="flex-1 pb-8">
                      <h4 className={`text-lg font-semibold ${event.completed ? (darkMode ? 'text-white' : 'text-gray-900') : 'text-gray-400'}`}>
                        {event.status}
                      </h4>
                      <p className={`text-sm ${event.completed ? (darkMode ? 'text-gray-300' : 'text-gray-600') : 'text-gray-400'} mt-1`}>
                        {event.date}
                      </p>
                      <p className={`text-sm ${event.completed ? (darkMode ? 'text-gray-400' : 'text-gray-700') : 'text-gray-400'} mt-1`}>
                        <FiMapPin className="inline mr-1" />
                        {event.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Help Section */}
            <div className="mt-8 pt-6 border-t border-gray-200 bg-gray-50 rounded-lg p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Need Help?</h4>
              <p className="text-gray-700 mb-4">
                If you have questions about your order or tracking information, we're here to help.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="btn-primary">
                  Contact Support
                </Link>
                <Link to="/help" className="btn-secondary">
                  Visit Help Center
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Information Cards */}
        {!trackingResult && (
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <FiPackage className="text-primary-600 text-4xl mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Track Multiple Orders</h3>
              <p className="text-gray-600 text-sm">
                Track all your orders by logging into your account
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <FiTruck className="text-primary-600 text-4xl mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-Time Updates</h3>
              <p className="text-gray-600 text-sm">
                Get live tracking updates via email and SMS
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <FiMapPin className="text-primary-600 text-4xl mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Delivery Notifications</h3>
              <p className="text-gray-600 text-sm">
                Receive alerts when your package is out for delivery
              </p>
            </div>
          </div>
        )}

        {/* FAQ Section */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Where can I find my tracking number?</h3>
              <p className="text-gray-700">
                Your tracking number is included in the shipping confirmation email sent after your order is dispatched. You can also find it in your account under the Orders section.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Why isn't my tracking number working?</h3>
              <p className="text-gray-700">
                It may take 24-48 hours for tracking information to update after your order ships. If it's been longer, please contact our support team.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">What if my package is delayed?</h3>
              <p className="text-gray-700">
                Delays can occur due to weather, carrier issues, or high volume periods. Check your tracking for updates or contact us if your package is significantly delayed past the estimated delivery date.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
