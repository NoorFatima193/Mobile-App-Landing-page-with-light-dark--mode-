import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial class on mount
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "text-yellow-300 mx-2 mb-2 lg:mb-0 transition duration-300"
      : "text-white hover:text-yellow-300 mx-2 mb-2 lg:mb-0 transition duration-300";

  return (
    <nav className="flex flex-col lg:flex-row justify-between items-center bg-blue-500 dark:bg-slate-800 p-4 sticky top-0 z-50 w-[90%] max-w-[1200px] mx-auto transition-colors duration-300 mt-2 rounded-xl shadow-lg">
      <Link to="/" className="text-white text-2xl font-bold no-underline mb-4 lg:mb-0">MobileApp</Link>

      <div className="flex flex-wrap justify-center items-center">
        <NavLink to="/" className={navLinkClass}>Home</NavLink>
        <NavLink to="/features" className={navLinkClass}>Features</NavLink>
        <NavLink to="/about" className={navLinkClass}>About</NavLink>
        <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
        <NavLink to="/login" className={navLinkClass}>Login</NavLink>
        <NavLink to="/register" className={navLinkClass}>Register</NavLink>
        <NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink>
        <NavLink to="/cart" className={navLinkClass}>Cart</NavLink>
        <NavLink to="/reviews" className={navLinkClass}>Reviews</NavLink>
        <NavLink to="/profile" className={navLinkClass}>Profile</NavLink>
        
        <button 
          onClick={toggleTheme} 
          className="ml-4 p-2 rounded-full bg-white text-blue-500 dark:bg-gray-700 dark:text-yellow-300 hover:bg-gray-100 dark:hover:bg-gray-600 transition duration-300 shadow-sm"
          aria-label="Toggle Dark Mode"
        >
          {isDark ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;