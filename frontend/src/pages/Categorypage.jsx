import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CategoriesCard from '../components/Categoriescard';
import axios from 'axios'; // Ensure axios is installed: npm install axios

function Categorypage() {
    const [wallpapers, setWallpapers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchWallpapers = async () => {
            try {
                const response = await axios.get('http://localhost:3000/wallpaper/wallpaper');
                // The API returns { data: [...] }
                setWallpapers(response.data.data);
            } catch (error) {
                console.error("Error fetching wallpapers:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchWallpapers();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    return (
        <div className="min-h-screen bg-black px-6 py-12">
            <div className="max-w-7xl mx-auto mb-10">
                <motion.h1 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-white text-5xl font-bold tracking-tight"
                >
                    Explore <span className="text-blue-500">Wallpapers</span>
                </motion.h1>
                <p className="text-gray-400 mt-2">Premium {wallpapers.length} high-quality picks for your setup.</p>
            </div>

            {loading ? (
                <div className="text-white text-center text-xl">Loading Gallery...</div>
            ) : (
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center"
                >
                    {wallpapers.map((wallpaper, index) => (
                        <CategoriesCard 
                            key={index} 
                            name={wallpaper.wallpaper_name} 
                            image={wallpaper.image_url}
                            quality={wallpaper.quality} 
                        />
                    ))}
                </motion.div>
            )}
        </div>
    );
}

export default Categorypage;