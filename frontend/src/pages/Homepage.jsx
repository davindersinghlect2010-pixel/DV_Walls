import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import WallpaperCard from '../components/WallpaperCard';

function Homepage() {
  const [wallpapers, setWallpapers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from API
  useEffect(() => {
    const fetchWallpapers = async () => {
      try {
        const response = await axios.get('http://localhost:3000/wallpaper/wallpaper');
        // Accessing the "data" array from your API response
        setWallpapers(response.data.data);
      } catch (error) {
        console.error("Error fetching wallpapers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWallpapers();
  }, []);

  // Use the first image from the API as the Hero background, 
  // or a fallback if the API hasn't loaded yet.
  const featuredWallpaper = wallpapers.length > 0 ? wallpapers[0] : null;

  return (
    <div className="min-h-screen bg-black pb-20">
      
      {/* 1. Hero Section: Featured Wallpaper */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative h-[60vh] w-full mb-12 overflow-hidden"
      >
        <img 
          src={featuredWallpaper?.image_url || "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1500"} 
          className="w-full h-full object-cover"
          alt="Featured"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute bottom-10 left-10 md:left-20">
          <motion.span 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-blue-500 font-bold tracking-[0.3em] text-sm uppercase"
          >
            Editor's Choice
          </motion.span>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white text-5xl md:text-7xl font-black mt-2"
          >
            {featuredWallpaper?.wallpaper_name || "The Horizon"} <br /> Collection
          </motion.h1>
        </div>
      </motion.div>

      {/* 2. Main Feed Section */}
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-end justify-between mb-8 border-b border-white/10 pb-4">
          <h2 className="text-white text-3xl font-bold">Latest Wallpapers</h2>
          <span className="text-blue-400 cursor-pointer hover:underline text-sm font-medium">View all</span>
        </div>

        {loading ? (
          <div className="text-gray-500 text-center py-20 text-xl animate-pulse">
            Fetching the latest visuals...
          </div>
        ) : (
          /* Responsive Grid with Staggered Entrance */
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center"
          >
            {wallpapers.map((wp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }} // Fast staggered appearance
              >
                <WallpaperCard 
                   title={wp.wallpaper_name} 
                   imageUrl={wp.image_url} 
                   quality={wp.quality} // Passing quality just in case your card supports it
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default Homepage;