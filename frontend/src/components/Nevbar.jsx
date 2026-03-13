import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Nevbar = () => {
  const location = useLocation();
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Categories', path: '/Category' },
   
    
  ];

  return (
    <nav className="sticky top-0 z-50 bg-blue-950/90 backdrop-blur-md border-b border-white/10 px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo/Brand Area */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold text-white tracking-tighter"
        >
          WALL<span className="text-blue-400">PIX</span>
        </motion.div>

        {/* Navigation Links */}
        <div className="flex gap-2">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className="relative px-4 py-2 text-lg font-medium transition-colors duration-300 rounded-full"
              >
                {/* Text Label */}
                <span className={`relative z-10 ${isActive ? 'text-white' : 'text-gray-400 hover:text-white'}`}>
                  {link.name}
                </span>

                {/* Animated Background Pill */}
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-blue-600 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.5)]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                {/* Hover Glow Effect */}
                <motion.div
                  whileHover={{ opacity: 1 }}
                  initial={{ opacity: 0 }}
                  className="absolute inset-0 bg-white/5 rounded-full -z-0"
                />
              </NavLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Nevbar;