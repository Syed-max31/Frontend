import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const Terms = () => {
  const { darkMode } = useTheme();
  
  return (
    <div className={`min-h-screen py-12 transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`rounded-lg shadow-md p-8 transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h1 className={`text-4xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Terms and Conditions</h1>
          
          <p className={`text-sm mb-8 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>Last updated: {new Date().toLocaleDateString()}</p>

          <div className={`space-y-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>1. Introduction</h2>
              <p className="leading-relaxed">
                Welcome to our E-commerce platform. These Terms and Conditions govern your use of our website and the purchase of products through our platform. By accessing or using our services, you agree to be bound by these terms.
              </p>
            </section>

            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>2. Account Registration</h2>
              <p className="leading-relaxed mb-2">
                To make purchases on our platform, you must create an account. You agree to:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Provide accurate and complete information</li>
                <li>Maintain the security of your password</li>
                <li>Accept responsibility for all activities under your account</li>
                <li>Notify us immediately of any unauthorized use</li>
              </ul>
            </section>

            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>3. Product Information</h2>
              <p className="leading-relaxed">
                We strive to display product information as accurately as possible. However, we do not warrant that product descriptions, pricing, or other content is accurate, complete, or error-free. We reserve the right to correct any errors and update information at any time without prior notice.
              </p>
            </section>

            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>4. Pricing and Payment</h2>
              <p className="leading-relaxed mb-2">
                All prices are listed in USD and are subject to change without notice. Payment terms include:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Payment is required at the time of purchase</li>
                <li>We accept major credit cards and other payment methods as displayed</li>
                <li>All transactions are processed securely through our payment gateway</li>
                <li>Prices include applicable taxes unless otherwise stated</li>
              </ul>
            </section>

            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>5. Orders and Delivery</h2>
              <p className="leading-relaxed mb-2">
                Order processing and delivery terms:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Orders are subject to acceptance and availability</li>
                <li>We reserve the right to refuse or cancel any order</li>
                <li>Delivery times are estimates and not guaranteed</li>
                <li>Risk of loss passes to you upon delivery</li>
              </ul>
            </section>

            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>6. Returns and Refunds</h2>
              <p className="leading-relaxed">
                We accept returns within 30 days of delivery for most products. Items must be unused and in original packaging. Refunds will be processed to the original payment method within 7-10 business days after receiving the returned item. Some items may not be eligible for return.
              </p>
            </section>

            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>7. User Conduct</h2>
              <p className="leading-relaxed mb-2">
                You agree not to:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Use the platform for any illegal purposes</li>
                <li>Interfere with the proper functioning of the website</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Submit false or misleading information</li>
                <li>Violate any applicable laws or regulations</li>
              </ul>
            </section>

            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>8. Intellectual Property</h2>
              <p className="leading-relaxed">
                All content on this platform, including text, graphics, logos, images, and software, is the property of our company or its content suppliers and is protected by copyright and other intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.
              </p>
            </section>

            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>9. Limitation of Liability</h2>
              <p className="leading-relaxed">
                To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use our services. Our total liability shall not exceed the amount paid by you for the products purchased.
              </p>
            </section>

            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>10. Privacy</h2>
              <p className="leading-relaxed">
                Your use of our platform is also governed by our Privacy Policy. Please review our Privacy Policy to understand how we collect, use, and protect your personal information.
              </p>
            </section>

            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>11. Modifications</h2>
              <p className="leading-relaxed">
                We reserve the right to modify these Terms and Conditions at any time. Changes will be effective immediately upon posting. Your continued use of the platform after changes are posted constitutes your acceptance of the modified terms.
              </p>
            </section>

            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>12. Governing Law</h2>
              <p className="leading-relaxed">
                These Terms and Conditions are governed by and construed in accordance with the laws of the jurisdiction in which our company is registered, without regard to its conflict of law provisions.
              </p>
            </section>

            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>13. Contact Information</h2>
              <p className="leading-relaxed">
                If you have any questions about these Terms and Conditions, please contact us through our <Link to="/contact" className={`underline transition ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-primary-600 hover:text-primary-700'}`}>Contact Page</Link>.
              </p>
            </section>
          </div>

          <div className={`mt-10 pt-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <p className={`text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              By using our platform, you acknowledge that you have read and understood these Terms and Conditions.
            </p>
            <div className="mt-4 text-center">
              <Link to="/" className={`inline-block px-6 py-3 rounded-lg font-semibold transition-colors ${darkMode ? 'bg-blue-900 text-white hover:bg-blue-800' : 'bg-primary-600 text-white hover:bg-primary-700'}`}>
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;
