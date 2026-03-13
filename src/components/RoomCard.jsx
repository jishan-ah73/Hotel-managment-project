import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Wifi, Coffee, Bath } from 'lucide-react';

const RoomCard = ({ room, index }) => {
  return (
    <div
      className="group relative bg-white dark:bg-darkSurface overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 rounded-lg flex flex-col h-full border border-gray-100 dark:border-white/5"
    >
      {/* Image Container with Hover Zoom */}
      <div className="relative h-72 overflow-hidden">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
        {room.featured && (
          <div className="absolute top-4 left-4 z-20 bg-accent text-primary px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm shadow-md">
            Featured
          </div>
        )}
        <div className="absolute bottom-4 right-4 z-20 bg-primary/90 dark:bg-black/90 text-white px-4 py-2 backdrop-blur-sm rounded-sm">
          <span className="text-xl font-bold">${room.price}</span>
          <span className="text-xs text-gray-300"> / night</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-serifw text-2xl font-semibold text-primary dark:text-white group-hover:text-accent dark:group-hover:text-amber-400 transition-colors duration-300">
            {room.name}
          </h3>
          <div className="flex items-center space-x-1 text-accent">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-semibold text-primary dark:text-gray-300">{room.rating}</span>
          </div>
        </div>
        
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-2">
          {room.description}
        </p>

        {/* Quick Amenities Icons (just a subset for visual appeal) */}
        <div className="flex space-x-4 mb-8 text-gray-400 dark:text-gray-500">
          <div className="flex items-center" title="Free Wi-Fi"><Wifi className="w-5 h-5" /></div>
          <div className="flex items-center" title="Premium Coffee"><Coffee className="w-5 h-5" /></div>
          <div className="flex items-center" title="Luxury Bathroom"><Bath className="w-5 h-5" /></div>
        </div>

        {/* Action Button */}
        <div className="mt-auto">
          <Link
            to={`/rooms/${room.id}`}
            className="block w-full text-center py-3 border border-primary dark:border-white text-primary dark:text-white hover:bg-primary dark:hover:bg-white hover:text-white dark:hover:text-black transition-all duration-300 uppercase tracking-widest text-sm font-semibold relative overflow-hidden group/btn"
          >
            <span className="relative z-10">View Details</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
