import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronDown, FiChevronUp, FiSearch } from 'react-icons/fi';
import { useTheme } from '../contexts/ThemeContext';

const Help = () => {
  const { darkMode } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState(null);

  const faqCategories = [
    {
      category: 'Orders & Shipping',
      faqs: [
        {
          question: 'How can I track my order?',
          answer: 'After your order is shipped, you will receive an email with a tracking number. You can also track your orders by logging into your account and visiting the Orders page.'
        },
        {
          question: 'What are the shipping costs?',
          answer: 'Shipping costs vary depending on your location and the shipping method selected. Free shipping is available on orders over $50. You can see the exact shipping cost at checkout before completing your purchase.'
        },
        {
          question: 'How long does delivery take?',
          answer: 'Standard delivery typically takes 5-7 business days. Express shipping options are available and take 2-3 business days. International orders may take 10-15 business days.'
        },
        {
          question: 'Can I change my shipping address after placing an order?',
          answer: 'If your order has not been shipped yet, you can contact our customer support to update the shipping address. Once shipped, address changes are not possible.'
        }
      ]
    },
    {
      category: 'Returns & Refunds',
      faqs: [
        {
          question: 'What is your return policy?',
          answer: 'We offer a 30-day return policy for most items. Products must be unused, in original packaging, and in the same condition as received. Some items like personalized products may not be eligible for returns.'
        },
        {
          question: 'How do I initiate a return?',
          answer: 'Log into your account, go to Orders, select the order you want to return, and click "Request Return". Follow the instructions to complete the return process.'
        },
        {
          question: 'When will I receive my refund?',
          answer: 'Refunds are processed within 7-10 business days after we receive your returned item. The refund will be credited to your original payment method.'
        },
        {
          question: 'Who pays for return shipping?',
          answer: 'If the return is due to our error or a defective product, we cover the return shipping costs. For other returns, customers are responsible for return shipping fees.'
        }
      ]
    },
    {
      category: 'Account & Payment',
      faqs: [
        {
          question: 'How do I create an account?',
          answer: 'Click the "Register" button in the top right corner, fill in your details including name, email, and password, then click "Create Account". You will receive a confirmation email.'
        },
        {
          question: 'I forgot my password. What should I do?',
          answer: 'Click on "Forgot Password" on the login page, enter your email address, and we will send you instructions to reset your password.'
        },
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept all major credit cards (Visa, MasterCard, American Express), debit cards, and secure online payment methods through Stripe.'
        },
        {
          question: 'Is my payment information secure?',
          answer: 'Yes, all payment transactions are processed through our secure payment gateway using SSL encryption. We do not store your complete credit card information on our servers.'
        }
      ]
    },
    {
      category: 'Products & Stock',
      faqs: [
        {
          question: 'How do I know if a product is in stock?',
          answer: 'Product availability is displayed on each product page. If an item is out of stock, you can sign up for email notifications when it becomes available again.'
        },
        {
          question: 'Do you restock sold-out items?',
          answer: 'We regularly restock popular items. You can subscribe to notifications on the product page to be alerted when the item is back in stock.'
        },
        {
          question: 'Are product images accurate?',
          answer: 'We strive to display accurate product images. However, actual colors may vary slightly due to monitor settings. Please check product descriptions for detailed specifications.'
        },
        {
          question: 'Can I get a discount on bulk orders?',
          answer: 'Yes, we offer discounts for bulk purchases. Please contact our customer support team with details about your order for a custom quote.'
        }
      ]
    },
    {
      category: 'Technical Issues',
      faqs: [
        {
          question: 'The website is not loading properly. What should I do?',
          answer: 'Try clearing your browser cache and cookies, or try accessing the site using a different browser. If the problem persists, please contact our technical support.'
        },
        {
          question: 'I cannot add items to my cart.',
          answer: 'Make sure you are logged in to your account and that the item is in stock. Try refreshing the page or clearing your browser cache. If the issue continues, contact support.'
        },
        {
          question: 'My order confirmation email did not arrive.',
          answer: 'Check your spam/junk folder. If you still cannot find it, log into your account and check your order history, or contact customer support with your order details.'
        },
        {
          question: 'How do I update my account information?',
          answer: 'Log into your account, go to Profile Settings, and you can update your personal information, shipping addresses, and password.'
        }
      ]
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredFAQs = faqCategories.map(category => ({
    ...category,
    faqs: category.faqs.filter(faq =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.faqs.length > 0);

  return (
    <div className={`min-h-screen py-12 transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={`text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Help Center</h1>
          <p className={`text-lg mb-8 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Find answers to frequently asked questions
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <FiSearch className={`absolute left-4 top-1/2 transform -translate-y-1/2 text-xl ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
            <input
              type="text"
              placeholder="Search for help..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-12 pr-4 py-3 rounded-lg border-2 focus:ring-2 focus:border-transparent transition-colors ${darkMode ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:ring-blue-500' : 'bg-white border-gray-300 text-gray-900 focus:ring-primary-500'}`}
            />
          </div>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-8">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((category, categoryIndex) => (
              <div key={categoryIndex} className={`rounded-lg shadow-md overflow-hidden transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <div className={`px-6 py-4 ${darkMode ? 'bg-blue-900 text-white' : 'bg-primary-600 text-white'}`}>
                  <h2 className="text-2xl font-semibold">{category.category}</h2>
                </div>
                <div className={`divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                  {category.faqs.map((faq, faqIndex) => {
                    const globalIndex = `${categoryIndex}-${faqIndex}`;
                    const isOpen = openIndex === globalIndex;
                    
                    return (
                      <div key={faqIndex} className="p-6">
                        <button
                          onClick={() => toggleFAQ(globalIndex)}
                          className="w-full flex items-center justify-between text-left"
                        >
                          <h3 className={`text-lg font-semibold pr-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            {faq.question}
                          </h3>
                          {isOpen ? (
                            <FiChevronUp className={`text-xl flex-shrink-0 ${darkMode ? 'text-blue-400' : 'text-primary-600'}`} />
                          ) : (
                            <FiChevronDown className={`text-xl flex-shrink-0 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                          )}
                        </button>
                        {isOpen && (
                          <div className={`mt-4 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-700'}`}>
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          ) : (
            <div className={`rounded-lg shadow-md p-12 text-center transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <p className={`text-lg ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                No results found for "{searchQuery}". Try different keywords.
              </p>
            </div>
          )}
        </div>

        {/* Contact Support */}
        <div className="mt-12 bg-primary-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Still need help?
          </h2>
          <p className="text-gray-700 mb-6">
            Can't find the answer you're looking for? Our customer support team is here to help.
          </p>
          <Link
            to="/contact"
            className="btn-primary inline-block"
          >
            Contact Support
          </Link>
        </div>

        {/* Quick Links */}
        <div className="mt-8 text-center space-x-6">
          <Link to="/terms" className="text-primary-600 hover:text-primary-700 underline">
            Terms & Conditions
          </Link>
          <Link to="/privacy" className="text-primary-600 hover:text-primary-700 underline">
            Privacy Policy
          </Link>
          <Link to="/about" className="text-primary-600 hover:text-primary-700 underline">
            About Us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Help;
