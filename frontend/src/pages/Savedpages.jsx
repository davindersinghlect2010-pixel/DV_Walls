import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WallpaperCard from '../components/WallpaperCard';
import { FolderHeart } from 'lucide-react'; // Optional icon

function Savedpages() {
  // In a real app, this would come from LocalStorage or a Database
  const [savedWallpapers, setSavedWallpapers] = useState([
    { id: 101, title: "Abstract Blue", url: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800" },
    { id: 102, title: "Cyber City", url: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=800" },
    { id: 103, title: "Forest Mist", url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800" },
  ]);

  return (
    <div className="min-h-screen bg-black px-6 py-12">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-12 flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-4xl font-bold"
          >
            Saved <span className="text-blue-500">Collection</span>
          </motion.h1>
          <p className="text-gray-400 mt-2">Your personal gallery of inspiration.</p>
        </div>
        
        <div className="text-right">
          <span className="text-gray-500 text-sm uppercase tracking-widest">Total Items</span>
          <p className="text-white text-2xl font-mono">{savedWallpapers.length}</p>
        </div>
      </div>

      {/* Grid or Empty State */}
      <div className="max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {savedWallpapers.length > 0 ? (
            <motion.div 
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center"
            >
              {savedWallpapers.map((wp, index) => (
                <motion.div
                  key={wp.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <WallpaperCard title={wp.title} imageUrl={wp.url} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            /* Empty State */
            <motion.div 
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-40 text-center"
            >
              <div className="p-6 bg-gray-900 rounded-full mb-6">
                <FolderHeart size={48} className="text-gray-600" />
              </div>
              <h2 className="text-white text-2xl font-semibold">No saved wallpapers yet</h2>
              <p className="text-gray-500 mt-2 max-w-xs">
                Explore the homepage and heart your favorite designs to see them here.
              </p>
              <button className="mt-8 px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold transition-all transform hover:scale-105">
                Go Explore
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default Savedpages;