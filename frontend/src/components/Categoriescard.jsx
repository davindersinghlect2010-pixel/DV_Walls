import React from 'react';
import { motion } from 'framer-motion';

const CategoriesCard = ({ name, image, quality }) => {
  return (
    <motion.div 
      whileHover="hover"
      initial="initial"
      className="relative w-full max-w-[400px] h-[250px] cursor-pointer overflow-hidden rounded-[30px] bg-gray-900 group"
    >
      {/* Background Image */}
      <motion.img 
        src={image} 
        alt={name}
        variants={{
          hover: { scale: 1.1, filter: "brightness(0.5)" },
          initial: { scale: 1, filter: "brightness(0.7)" }
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full h-full object-cover"
      />

      {/* Quality Badge (New) */}
      <div className="absolute top-4 right-4 z-10">
        <span className="bg-blue-600/80 backdrop-blur-md text-[10px] text-white px-3 py-1 rounded-full font-bold">
          {quality}
        </span>
      </div>

      {/* Centered Overlay Text */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="text-center">
          <motion.h2 
            variants={{
              hover: { y: -5, opacity: 1 },
              initial: { y: 0, opacity: 0.9 }
            }}
            className="text-white text-3xl font-black uppercase tracking-tighter drop-shadow-2xl leading-none"
          >
            {name}
          </motion.h2>
          
          <motion.div 
            variants={{
              hover: { width: "100%", opacity: 1 },
              initial: { width: "0%", opacity: 0 }
            }}
            className="h-1 bg-blue-500 mx-auto mt-2 rounded-full"
          />
        </div>
      </div>

      {/* Footer Tag */}
      <motion.div 
        variants={{
          hover: { y: 0, opacity: 1 },
          initial: { y: 20, opacity: 0 }
        }}
        className="absolute bottom-6 left-0 right-0 text-center"
      >
        <span className="text-[10px] text-blue-300 font-bold tracking-[0.3em] uppercase">
          View Wallpaper
        </span>
      </motion.div>
    </motion.div>
  );
};

export default CategoriesCard;