import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-500 dark:bg-slate-800 text-white mt-auto transition-colors duration-300">
      <div className="w-[90%] max-w-[1200px] mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Column 1: About */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">MobileApp</h3>
            <p className="text-blue-100 dark:text-gray-300 mb-4 transition-colors duration-300">
              Smart, Fast and Secure Mobile Application for your daily life. Manage your tasks, stay secure, and enjoy a modern user experience.
            </p>
            <div className="flex gap-4">
              <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center cursor-pointer hover:bg-white/40 transition">📘</span>
              <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center cursor-pointer hover:bg-white/40 transition">🐦</span>
              <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center cursor-pointer hover:bg-white/40 transition">📸</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2 text-blue-100 dark:text-gray-300">
              <li><Link to="/" className="hover:text-yellow-300 transition">Home</Link></li>
              <li><Link to="/features" className="hover:text-yellow-300 transition">Features</Link></li>
              <li><Link to="/about" className="hover:text-yellow-300 transition">About Us</Link></li>
              <li><Link to="/reviews" className="hover:text-yellow-300 transition">Reviews</Link></li>
              <li><Link to="/contact" className="hover:text-yellow-300 transition">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Contact Info</h3>
            <ul className="space-y-3 text-blue-100 dark:text-gray-300">
              <li className="flex items-start gap-3">
                <span>📍</span>
                <span>123 Innovation Drive,<br/>Tech City, TC 90210</span>
              </li>
              <li className="flex items-center gap-3">
                <span>📞</span>
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <span>📧</span>
                <span>support@mobileapp.com</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="border-t border-blue-400 dark:border-gray-700 transition-colors duration-300 py-4 text-center">
        <p className="text-sm text-blue-100 dark:text-gray-400 transition-colors duration-300">
          &copy; {new Date().getFullYear()} MobileApp Landing Page | All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;