import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const About = () => {
  const { darkMode } = useTheme();
  
  return (
    <div className={`min-h-screen py-12 transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`rounded-lg shadow-md p-8 transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h1 className={`text-4xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>About ShopHub</h1>
          
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p className="text-lg">
              Welcome to ShopHub, your one-stop destination for quality products at unbeatable prices.
            </p>
            
            <p>
              Founded in 2024, ShopHub has been committed to providing customers with an exceptional
              online shopping experience. We offer a wide range of products across various categories,
              from electronics to sports equipment, all carefully curated to meet your needs.
            </p>
            
            <h2 className={`text-2xl font-bold mt-8 mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Our Mission</h2>
            <p>
              Our mission is to make online shopping easy, enjoyable, and accessible to everyone. We
              strive to offer the best products, competitive prices, and outstanding customer service.
            </p>
            
            <h2 className={`text-2xl font-bold mt-8 mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Why Choose Us?</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Wide selection of quality products</li>
              <li>Competitive prices and regular deals</li>
              <li>Secure payment options</li>
              <li>Fast and reliable shipping</li>
              <li>Excellent customer support</li>
              <li>Easy returns and refunds</li>
            </ul>
            
            <div className={`mt-8 pt-8 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <Link to="/contact" className={`inline-block px-6 py-3 rounded-lg font-semibold transition-colors ${darkMode ? 'bg-blue-900 text-white hover:bg-blue-800' : 'bg-primary-600 text-white hover:bg-primary-700'}`}>
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
