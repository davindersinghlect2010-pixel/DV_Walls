import React from 'react';
import { motion } from 'framer-motion';

const WallpaperCard = ({ 
  title = "Nature's Silence", 
  imageUrl = "https://cdn.pixabay.com/photo/2018/01/14/23/12/nature-3082832_960_720.jpg" 
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -8 }}
      className="relative group w-[280px] bg-gray-950 rounded-2xl overflow-hidden shadow-lg border border-white/5"
    >
      {/* Image Container - Height reduced for a sleeker look */}
      <div className="relative h-[240px] overflow-hidden">
        <motion.img 
          src={imageUrl} 
          alt={title}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="w-full h-full object-cover"
        />
        
        {/* Subtle Gradient Overlay (Always visible at bottom for text contrast) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Footer Info */}
      <div className="p-4">
        <motion.h3 
          className="text-white font-semibold truncate text-base tracking-tight"
          whileHover={{ x: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {title}
        </motion.h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
          <p className="text-gray-500 text-[10px] uppercase font-bold tracking-[0.2em]">
            Ultra HD
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default WallpaperCard;