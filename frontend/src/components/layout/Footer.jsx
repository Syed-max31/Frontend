import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">ShopHub</h3>
            <p className="text-sm mb-4">
              Your one-stop destination for quality products at the best prices. Shop with confidence!
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-400 transition">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="hover:text-primary-400 transition">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="hover:text-primary-400 transition">
                <FiInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/shop" className="hover:text-primary-400 transition">Shop</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary-400 transition">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary-400 transition">Contact</Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-primary-400 transition">Terms & Conditions</Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-primary-400 transition">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/help" className="hover:text-primary-400 transition">Help Center</Link>
              </li>
              <li>
                <Link to="/shipping" className="hover:text-primary-400 transition">Shipping Info</Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-primary-400 transition">Returns</Link>
              </li>
              <li>
                <Link to="/track-order" className="hover:text-primary-400 transition">Track Order</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <FiMapPin size={18} />
                <span className="text-sm">123 Main St, City, Country</span>
              </li>
              <li className="flex items-center space-x-3">
                <FiPhone size={18} />
                <span className="text-sm">+1 234 567 890</span>
              </li>
              <li className="flex items-center space-x-3">
                <FiMail size={18} />
                <span className="text-sm">support@shophub.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} ShopHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
