import React from 'react';
import { Link } from 'react-router-dom';
import { FiTruck, FiPackage, FiMapPin, FiClock } from 'react-icons/fi';
import { useTheme } from '../contexts/ThemeContext';

const Shipping = () => {
  const { darkMode } = useTheme();
  
  return (
    <div className={`min-h-screen py-12 transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`rounded-lg shadow-md p-8 transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h1 className={`text-4xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Shipping Information</h1>
          
          <p className={`text-lg mb-8 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            We strive to deliver your orders quickly and safely. Here's everything you need to know about our shipping policies.
          </p>

          <div className="space-y-8">
            {/* Shipping Methods */}
            <section>
              <div className="flex items-center mb-4">
                <FiTruck className={`text-3xl mr-3 ${darkMode ? 'text-blue-400' : 'text-primary-600'}`} />
                <h2 className={`text-2xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Shipping Methods</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 mt-4">
                <div className={`border-2 rounded-lg p-6 transition-colors ${darkMode ? 'border-gray-700 bg-gray-750' : 'border-gray-200 bg-white'}`}>
                  <h3 className={`text-xl font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Standard Shipping</h3>
                  <p className={`mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Delivery: 5-7 business days</p>
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Cost: $4.99 (Free on orders over $50)</p>
                </div>
                
                <div className={`border-2 rounded-lg p-6 transition-colors ${darkMode ? 'border-gray-700 bg-gray-750' : 'border-gray-200 bg-white'}`}>
                  <h3 className={`text-xl font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Express Shipping</h3>
                  <p className={`mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Delivery: 2-3 business days</p>
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Cost: $14.99</p>
                </div>
                
                <div className={`border-2 rounded-lg p-6 transition-colors ${darkMode ? 'border-gray-700 bg-gray-750' : 'border-gray-200 bg-white'}`}>
                  <h3 className={`text-xl font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Overnight Shipping</h3>
                  <p className={`mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Delivery: 1 business day</p>
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Cost: $24.99</p>
                </div>
                
                <div className={`border-2 rounded-lg p-6 transition-colors ${darkMode ? 'border-gray-700 bg-gray-750' : 'border-gray-200 bg-white'}`}>
                  <h3 className={`text-xl font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>International Shipping</h3>
                  <p className={`mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Delivery: 10-15 business days</p>
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Cost: Calculated at checkout</p>
                </div>
              </div>
            </section>

            {/* Processing Time */}
            <section>
              <div className="flex items-center mb-4">
                <FiClock className={`text-3xl mr-3 ${darkMode ? 'text-blue-400' : 'text-primary-600'}`} />
                <h2 className={`text-2xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Order Processing Time</h2>
              </div>
              <div className={`rounded-lg p-6 transition-colors ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <ul className={`space-y-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <li className="flex items-start">
                    <span className={`mr-2 ${darkMode ? 'text-blue-400' : 'text-primary-600'}`}>•</span>
                    <span>Orders placed before 2:00 PM EST Monday-Friday are typically processed and shipped the same day</span>
                  </li>
                  <li className="flex items-start">
                    <span className={`mr-2 ${darkMode ? 'text-blue-400' : 'text-primary-600'}`}>•</span>
                    <span>Orders placed after 2:00 PM EST or on weekends/holidays are processed the next business day</span>
                  </li>
                  <li className="flex items-start">
                    <span className={`mr-2 ${darkMode ? 'text-blue-400' : 'text-primary-600'}`}>•</span>
                    <span>Processing time: 1-2 business days for most items</span>
                  </li>
                  <li className="flex items-start">
                    <span className={`mr-2 ${darkMode ? 'text-blue-400' : 'text-primary-600'}`}>•</span>
                    <span>Custom or personalized items may require 3-5 additional business days</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Shipping Locations */}
            <section>
              <div className="flex items-center mb-4">
                <FiMapPin className={`text-3xl mr-3 ${darkMode ? 'text-blue-400' : 'text-primary-600'}`} />
                <h2 className={`text-2xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Shipping Locations</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Domestic Shipping</h3>
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                    We ship to all 50 U.S. states, including Alaska, Hawaii, and U.S. territories (Puerto Rico, Guam, U.S. Virgin Islands).
                  </p>
                </div>
                <div>
                  <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>International Shipping</h3>
                  <p className={`mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    We ship to over 100 countries worldwide. International shipping rates and delivery times vary by destination.
                  </p>
                  <p className={`text-sm italic ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
                    Note: International orders may be subject to customs duties and taxes, which are the responsibility of the customer.
                  </p>
                </div>
              </div>
            </section>

            {/* Order Tracking */}
            <section>
              <div className="flex items-center mb-4">
                <FiPackage className={`text-3xl mr-3 ${darkMode ? 'text-blue-400' : 'text-primary-600'}`} />
                <h2 className={`text-2xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Order Tracking</h2>
              </div>
              <div className={`space-y-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                <p>
                  Once your order ships, you will receive a shipping confirmation email with a tracking number and a link to track your package.
                </p>
                <p>
                  You can also track your order by:
                </p>
                <ul className="list-disc list-inside ml-4 space-y-2">
                  <li>Logging into your account and visiting the <Link to="/orders" className={`underline transition ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-primary-600 hover:text-primary-700'}`}>Orders page</Link></li>
                  <li>Using the tracking number provided in your shipping confirmation email</li>
                  <li>Contacting our customer support team</li>
                </ul>
              </div>
            </section>

            {/* Shipping Restrictions */}
            <section>
              <h2 className={`text-2xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Shipping Restrictions</h2>
              <div className={`border-2 rounded-lg p-6 transition-colors ${darkMode ? 'bg-yellow-900/20 border-yellow-700' : 'bg-yellow-50 border-yellow-200'}`}>
                <ul className={`space-y-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <li className="flex items-start">
                    <span className={`mr-2 ${darkMode ? 'text-yellow-500' : 'text-yellow-600'}`}>⚠</span>
                    <span>We do not ship to P.O. boxes for expedited shipping methods</span>
                  </li>
                  <li className="flex items-start">
                    <span className={`mr-2 ${darkMode ? 'text-yellow-500' : 'text-yellow-600'}`}>⚠</span>
                    <span>Some products may have shipping restrictions based on size, weight, or destination</span>
                  </li>
                  <li className="flex items-start">
                    <span className={`mr-2 ${darkMode ? 'text-yellow-500' : 'text-yellow-600'}`}>⚠</span>
                    <span>Certain items cannot be shipped internationally due to customs regulations</span>
                  </li>
                  <li className="flex items-start">
                    <span className={`mr-2 ${darkMode ? 'text-yellow-500' : 'text-yellow-600'}`}>⚠</span>
                    <span>Delivery may be delayed during peak seasons or due to weather conditions</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Lost or Damaged Packages */}
            <section>
              <h2 className={`text-2xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Lost or Damaged Packages</h2>
              <div className={`space-y-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                <p>
                  If your package is lost or arrives damaged:
                </p>
                <ol className="list-decimal list-inside ml-4 space-y-2">
                  <li>Contact us within 48 hours of delivery (or expected delivery date for lost packages)</li>
                  <li>Provide your order number and tracking information</li>
                  <li>For damaged items, include photos of the damaged product and packaging</li>
                  <li>We will investigate and provide a replacement or refund as appropriate</li>
                </ol>
                <p className={`text-sm mt-4 ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
                  All shipments are insured, and we work with carriers to resolve issues quickly.
                </p>
              </div>
            </section>

            {/* Address Changes */}
            <section>
              <h2 className={`text-2xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Address Changes</h2>
              <div className={`space-y-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                <p>
                  <strong>Before Shipping:</strong> If you need to change your shipping address, contact us immediately. We can update the address if the order has not been processed yet.
                </p>
                <p>
                  <strong>After Shipping:</strong> Once a package is in transit, we cannot change the shipping address. You may need to contact the carrier directly for delivery instructions.
                </p>
              </div>
            </section>

            {/* Free Shipping */}
            <section className={`border-2 rounded-lg p-6 transition-colors ${darkMode ? 'bg-blue-900/20 border-blue-700' : 'bg-primary-50 border-primary-200'}`}>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>🎉 Free Shipping Offer</h2>
              <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Get <strong>FREE Standard Shipping</strong> on all orders over <strong>$50</strong> within the United States!
              </p>
              <p className={`mt-2 text-sm ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
                *Offer applies to standard shipping only. Other restrictions may apply.
              </p>
            </section>
          </div>

          {/* Contact & Help */}
          <div className={`mt-10 pt-6 border-t text-center transition-colors ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Have questions about shipping? Visit our <Link to="/help" className={`underline transition ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-primary-600 hover:text-primary-700'}`}>Help Center</Link> or <Link to="/contact" className={`underline transition ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-primary-600 hover:text-primary-700'}`}>Contact Us</Link>.
            </p>
            <Link to="/shop" className={`inline-block px-6 py-3 rounded-lg font-semibold transition-colors ${darkMode ? 'bg-blue-900 text-white hover:bg-blue-800' : 'bg-primary-600 text-white hover:bg-primary-700'}`}>
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shipping;
