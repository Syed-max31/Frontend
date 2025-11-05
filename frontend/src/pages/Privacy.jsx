import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const Privacy = () => {
  const { darkMode } = useTheme();
  
  return (
    <div className={`min-h-screen py-12 transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`rounded-lg shadow-md p-8 transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h1 className={`text-4xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Privacy Policy</h1>
          
          <p className={`text-sm mb-8 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>Last updated: {new Date().toLocaleDateString()}</p>

          <div className={`space-y-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>1. Introduction</h2>
              <p className="leading-relaxed">
                We value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our e-commerce platform and make purchases through our services.
              </p>
            </section>

            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>2. Information We Collect</h2>
              <p className="leading-relaxed mb-3">
                We collect several types of information from and about users of our platform:
              </p>
              
              <h3 className={`text-xl font-semibold mb-2 mt-4 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>2.1 Personal Information</h3>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Name and contact information (email address, phone number)</li>
                <li>Billing and shipping addresses</li>
                <li>Payment information (processed securely through our payment gateway)</li>
                <li>Account credentials (username and password)</li>
                <li>Purchase history and preferences</li>
              </ul>

              <h3 className={`text-xl font-semibold mb-2 mt-4 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>2.2 Technical Information</h3>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>IP address and browser type</li>
                <li>Device information and operating system</li>
                <li>Browsing behavior and clickstream data</li>
                <li>Cookies and similar tracking technologies</li>
                <li>Log files and usage statistics</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">3. How We Use Your Information</h2>
              <p className="leading-relaxed mb-2">
                We use the collected information for various purposes:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Process and fulfill your orders</li>
                <li>Manage your account and provide customer support</li>
                <li>Send order confirmations and shipping updates</li>
                <li>Improve our products, services, and user experience</li>
                <li>Personalize your shopping experience</li>
                <li>Send promotional emails and marketing communications (with your consent)</li>
                <li>Detect and prevent fraud and security threats</li>
                <li>Comply with legal obligations and enforce our terms</li>
                <li>Analyze usage patterns and trends</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">4. Information Sharing and Disclosure</h2>
              <p className="leading-relaxed mb-2">
                We may share your information with:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li><strong>Service Providers:</strong> Third-party vendors who assist in payment processing, shipping, email delivery, and analytics</li>
                <li><strong>Business Partners:</strong> Trusted partners who help us operate our platform</li>
                <li><strong>Legal Requirements:</strong> When required by law, court order, or government request</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
                <li><strong>With Your Consent:</strong> When you explicitly authorize us to share your information</li>
              </ul>
              <p className="leading-relaxed mt-3">
                We do not sell your personal information to third parties for their marketing purposes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">5. Cookies and Tracking Technologies</h2>
              <p className="leading-relaxed mb-2">
                We use cookies and similar technologies to:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Remember your preferences and settings</li>
                <li>Keep you logged in to your account</li>
                <li>Analyze site traffic and usage patterns</li>
                <li>Deliver personalized content and advertisements</li>
                <li>Improve site functionality and performance</li>
              </ul>
              <p className="leading-relaxed mt-3">
                You can control cookies through your browser settings, but disabling them may affect your ability to use certain features of our platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">6. Data Security</h2>
              <p className="leading-relaxed">
                We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                <li>SSL/TLS encryption for data transmission</li>
                <li>Secure password hashing and authentication</li>
                <li>Regular security audits and monitoring</li>
                <li>Access controls and employee training</li>
                <li>Secure payment processing through PCI-compliant providers</li>
              </ul>
              <p className="leading-relaxed mt-3">
                However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">7. Your Rights and Choices</h2>
              <p className="leading-relaxed mb-2">
                You have the following rights regarding your personal information:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li><strong>Access:</strong> Request access to your personal information</li>
                <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                <li><strong>Deletion:</strong> Request deletion of your personal information</li>
                <li><strong>Opt-Out:</strong> Unsubscribe from marketing emails</li>
                <li><strong>Data Portability:</strong> Request a copy of your data in a portable format</li>
                <li><strong>Restriction:</strong> Limit how we use your information</li>
              </ul>
              <p className="leading-relaxed mt-3">
                To exercise these rights, please contact us through our <Link to="/contact" className={`underline transition ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-primary-600 hover:text-primary-700'}`}>Contact Page</Link>.
              </p>
            </section>

            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>8. Data Retention</h2>
              <p className="leading-relaxed">
                We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. When we no longer need your information, we will securely delete or anonymize it.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">9. Children's Privacy</h2>
              <p className="leading-relaxed">
                Our services are not directed to individuals under the age of 13. We do not knowingly collect personal information from children. If we become aware that we have collected information from a child without parental consent, we will take steps to delete that information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">10. Third-Party Links</h2>
              <p className="leading-relaxed">
                Our platform may contain links to third-party websites or services. We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies before providing any personal information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">11. International Data Transfers</h2>
              <p className="leading-relaxed">
                Your information may be transferred to and processed in countries other than your country of residence. We ensure that appropriate safeguards are in place to protect your information in accordance with this Privacy Policy and applicable laws.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">12. Changes to This Privacy Policy</h2>
              <p className="leading-relaxed">
                We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any material changes by posting the updated policy on our platform and updating the "Last Updated" date. Your continued use of our services after changes are posted constitutes your acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>13. Contact Us</h2>
              <p className="leading-relaxed">
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us through our <Link to="/contact" className={`underline transition ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-primary-600 hover:text-primary-700'}`}>Contact Page</Link>.
              </p>
            </section>
          </div>

          <div className={`mt-10 pt-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <p className={`text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              By using our platform, you acknowledge that you have read and understood this Privacy Policy.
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

export default Privacy;
