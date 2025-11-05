import React from 'react';
import { Link } from 'react-router-dom';
import { FiRefreshCw, FiCheckCircle, FiXCircle, FiAlertCircle } from 'react-icons/fi';
import { useTheme } from '../contexts/ThemeContext';

const Returns = () => {
  const { darkMode } = useTheme();
  
  return (
    <div className={`min-h-screen py-12 transition-colors ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`rounded-lg shadow-md p-8 transition-colors ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h1 className={`text-4xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Returns & Refunds Policy</h1>
          
          <p className={`text-lg mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            We want you to be completely satisfied with your purchase. If you're not happy with your order, we're here to help.
          </p>

          <div className="space-y-8">
            {/* Return Policy Overview */}
            <section>
              <div className="flex items-center mb-4">
                <FiRefreshCw className={`text-3xl mr-3 ${darkMode ? 'text-primary-400' : 'text-primary-600'}`} />
                <h2 className={`text-2xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>30-Day Return Policy</h2>
              </div>
              <div className={`rounded-lg p-6 ${darkMode ? 'bg-primary-900/20 border border-primary-700' : 'bg-primary-50 border border-primary-200'}`}>
                <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  You have <strong>30 days</strong> from the date of delivery to return most items for a full refund or exchange.
                </p>
              </div>
            </section>

            {/* Return Requirements */}
            <section>
              <h2 className={`text-2xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Return Requirements</h2>
              <div className="space-y-3">
                <div className="flex items-start">
                  <FiCheckCircle className={`text-xl mr-3 mt-1 flex-shrink-0 ${darkMode ? 'text-green-400' : 'text-green-500'}`} />
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Items must be unused and in the same condition that you received them</p>
                </div>
                <div className="flex items-start">
                  <FiCheckCircle className={`text-xl mr-3 mt-1 flex-shrink-0 ${darkMode ? 'text-green-400' : 'text-green-500'}`} />
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Items must be in their original packaging with all tags attached</p>
                </div>
                <div className="flex items-start">
                  <FiCheckCircle className={`text-xl mr-3 mt-1 flex-shrink-0 ${darkMode ? 'text-green-400' : 'text-green-500'}`} />
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Include the original receipt or proof of purchase</p>
                </div>
                <div className="flex items-start">
                  <FiCheckCircle className={`text-xl mr-3 mt-1 flex-shrink-0 ${darkMode ? 'text-green-400' : 'text-green-500'}`} />
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Return within 30 days of delivery</p>
                </div>
              </div>
            </section>

            {/* How to Return */}
            <section>
              <h2 className={`text-2xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>How to Return an Item</h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">1</div>
                  <div>
                    <h3 className={`text-lg font-semibold mb-1 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Log into Your Account</h3>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Visit the <Link to="/orders" className={`underline ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-primary-600 hover:text-primary-700'}`}>Orders page</Link> and select the order you wish to return.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">2</div>
                  <div>
                    <h3 className={`text-lg font-semibold mb-1 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Request a Return</h3>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Click "Request Return" and select the items you want to return. Provide a reason for the return.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">3</div>
                  <div>
                    <h3 className={`text-lg font-semibold mb-1 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Print Return Label</h3>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>We'll email you a prepaid return shipping label. Print it and attach it to your package.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">4</div>
                  <div>
                    <h3 className={`text-lg font-semibold mb-1 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Ship Your Return</h3>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Drop off your package at any authorized shipping location or schedule a pickup.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">5</div>
                  <div>
                    <h3 className={`text-lg font-semibold mb-1 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Receive Your Refund</h3>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Once we receive and inspect your return, we'll process your refund within 7-10 business days.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Refund Information */}
            <section>
              <h2 className={`text-2xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Refund Information</h2>
              <div className={`rounded-lg p-6 space-y-3 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <div>
                  <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Processing Time</h3>
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Refunds are processed within 7-10 business days after we receive your returned item.</p>
                </div>
                <div>
                  <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Refund Method</h3>
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Refunds are issued to your original payment method. Depending on your bank or credit card company, it may take an additional 3-5 business days to appear in your account.</p>
                </div>
                <div>
                  <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Partial Refunds</h3>
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>In certain situations, partial refunds may be granted for items that show signs of use or are missing original packaging.</p>
                </div>
              </div>
            </section>

            {/* Return Shipping Costs */}
            <section>
              <h2 className={`text-2xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Return Shipping Costs</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className={`rounded-lg p-6 ${darkMode ? 'bg-green-900/20 border border-green-700' : 'border border-green-300 bg-green-50'}`}>
                  <h3 className={`text-lg font-semibold mb-2 flex items-center ${darkMode ? 'text-green-400' : 'text-green-800'}`}>
                    <FiCheckCircle className="mr-2" />
                    Free Return Shipping
                  </h3>
                  <ul className={`space-y-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    <li>• Defective or damaged items</li>
                    <li>• Wrong item received</li>
                    <li>• Our error (e.g., incorrect description)</li>
                  </ul>
                </div>
                
                <div className={`rounded-lg p-6 ${darkMode ? 'bg-orange-900/20 border border-orange-700' : 'border border-orange-300 bg-orange-50'}`}>
                  <h3 className={`text-lg font-semibold mb-2 flex items-center ${darkMode ? 'text-orange-400' : 'text-orange-800'}`}>
                    <FiAlertCircle className="mr-2" />
                    Customer-Paid Return Shipping
                  </h3>
                  <ul className={`space-y-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    <li>• Change of mind</li>
                    <li>• Ordered wrong size/color</li>
                    <li>• No longer needed</li>
                  </ul>
                  <p className={`text-sm mt-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>A $6.99 return shipping fee will be deducted from your refund.</p>
                </div>
              </div>
            </section>

            {/* Non-Returnable Items */}
            <section>
              <h2 className={`text-2xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Non-Returnable Items</h2>
              <div className={`rounded-lg p-6 ${darkMode ? 'bg-red-900/20 border border-red-700' : 'bg-red-50 border border-red-200'}`}>
                <p className={`mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>The following items cannot be returned:</p>
                <div className="space-y-2">
                  <div className="flex items-start">
                    <FiXCircle className={`text-xl mr-3 mt-1 flex-shrink-0 ${darkMode ? 'text-red-400' : 'text-red-500'}`} />
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Gift cards and downloadable products</p>
                  </div>
                  <div className="flex items-start">
                    <FiXCircle className={`text-xl mr-3 mt-1 flex-shrink-0 ${darkMode ? 'text-red-400' : 'text-red-500'}`} />
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Personalized or custom-made items</p>
                  </div>
                  <div className="flex items-start">
                    <FiXCircle className={`text-xl mr-3 mt-1 flex-shrink-0 ${darkMode ? 'text-red-400' : 'text-red-500'}`} />
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Opened software, media, or hygiene products</p>
                  </div>
                  <div className="flex items-start">
                    <FiXCircle className={`text-xl mr-3 mt-1 flex-shrink-0 ${darkMode ? 'text-red-400' : 'text-red-500'}`} />
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Sale or clearance items marked as "Final Sale"</p>
                  </div>
                  <div className="flex items-start">
                    <FiXCircle className={`text-xl mr-3 mt-1 flex-shrink-0 ${darkMode ? 'text-red-400' : 'text-red-500'}`} />
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Items returned after 30 days</p>
                  </div>
                </div>
              </div>
            </section>

            {/* International Returns */}
            <section>
              <h2 className={`text-2xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>International Returns</h2>
              <div className={`space-y-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                <p>
                  International customers are responsible for return shipping costs unless the return is due to our error or a defective product.
                </p>
                <p>
                  We cannot refund original international shipping charges. Customs duties and taxes are non-refundable.
                </p>
              </div>
            </section>
          </div>

          {/* Contact Section */}
          <div className={`mt-10 pt-6 text-center ${darkMode ? 'border-t border-gray-700' : 'border-t border-gray-200'}`}>
            <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Need Help with a Return?</h2>
            <p className={`mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Our customer support team is here to assist you with any questions about returns or refunds.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className={`btn-primary ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : ''}`}>
                Contact Support
              </Link>
              <Link to="/help" className={`btn-secondary ${darkMode ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' : ''}`}>
                Visit Help Center
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Returns;
