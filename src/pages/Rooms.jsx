import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import RoomCard from '../components/RoomCard';
import { roomsData } from '../data/rooms';

const Rooms = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredRooms = roomsData.filter((room) => {
    const matchesSearch = room.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRating = room.rating >= minRating;
    const matchesPrice = room.price <= maxPrice;
    return matchesSearch && matchesRating && matchesPrice;
  });

  return (
    <div className="bg-background dark:bg-darkBase min-h-screen pt-24 pb-16 transition-colors duration-300">
      
      {/* Header */}
      <div className="relative py-20 bg-primary mb-16 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=2000&auto=format&fit=crop" 
            alt="Rooms Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="uppercase tracking-[0.3em] text-accent text-sm font-bold mb-4"
          >
            Accommodations
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serifw font-bold mb-6"
          >
            Our Rooms & Suites
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-300 max-w-2xl mx-auto leading-relaxed"
          >
            Whether you're looking for a cozy retreat or a lavish penthouse, we offer an array of beautifully appointed rooms designed for your ultimate comfort.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Search & Filter Bar */}
        <div className="mb-12 glass dark:glass-dark p-4 md:p-6 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between shadow-xl z-20 relative">
          
          <div className="relative w-full md:w-1/2 lg:w-1/3">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search rooms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent text-primary dark:text-white transition-colors"
            />
          </div>

          <div className="flex gap-4 w-full md:w-auto">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex-1 md:flex-none flex items-center justify-center px-6 py-3 bg-primary dark:bg-white/10 text-white rounded-xl hover:bg-black transition-colors border border-transparent dark:border-white/10"
            >
              <SlidersHorizontal className="w-5 h-5 mr-2" />
              <span>Filters {isFilterOpen ? <X className="inline w-4 h-4 ml-2"/> : ''}</span>
            </button>
          </div>
        </div>

        {/* Filter Dropdown */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="glass dark:glass-dark p-6 rounded-2xl mb-12 overflow-hidden shadow-lg border border-gray-100 dark:border-white/10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold text-primary dark:text-gray-300 mb-4 uppercase tracking-wider">
                    Max Price Per Night: ${maxPrice}
                  </label>
                  <input
                    type="range"
                    min="100"
                    max="2000"
                    step="50"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full accent-accent"
                  />
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
                    <span>$100</span>
                    <span>$2000+</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-primary dark:text-gray-300 mb-4 uppercase tracking-wider">
                    Minimum Rating: {minRating} Stars
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="5"
                    step="0.5"
                    value={minRating}
                    onChange={(e) => setMinRating(e.target.value)}
                    className="w-full accent-accent"
                  />
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
                    <span>Any</span>
                    <span>5 Stars</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredRooms.length > 0 ? (
              filteredRooms.map((room, index) => (
                <motion.div
                  key={room.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <RoomCard room={room} index={index} />
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-20"
              >
                <div className="text-gray-400 dark:text-gray-500 mb-4">
                  <Search className="w-16 h-16 mx-auto opacity-50" />
                </div>
                <h3 className="text-2xl font-serifw text-primary dark:text-white mb-2">No Rooms Found</h3>
                <p className="text-gray-600 dark:text-gray-400">Try adjusting your filters or search query.</p>
                <button 
                  onClick={() => { setSearchQuery(''); setMaxPrice(2000); setMinRating(0); }}
                  className="mt-6 px-6 py-2 border border-accent text-accent hover:bg-accent hover:text-white dark:hover:text-primary transition-colors rounded-lg font-bold uppercase tracking-wide text-sm"
                >
                  Reset Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Rooms;
