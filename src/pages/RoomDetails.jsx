import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Check, ChevronLeft, ChevronRight, Calendar, Users, ShieldCheck } from 'lucide-react';
import { roomsData } from '../data/rooms';
import toast from 'react-hot-toast';

const RoomDetails = () => {
  const { id } = useParams();
  const room = roomsData.find(r => r.id === parseInt(id));
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loadingBooking, setLoadingBooking] = useState(false);
  
  // Booking Form State
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!room) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background dark:bg-darkBase">
        <h2 className="text-3xl font-serifw text-primary dark:text-white mb-4">Room Not Found</h2>
        <Link to="/rooms" className="text-accent hover:underline">Return to all rooms</Link>
      </div>
    );
  }

  const images = room.images || [room.image]; // Fallback to single image

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);

  const handleBooking = (e) => {
    e.preventDefault();
    if (!checkIn || !checkOut) {
      toast.error("Please select both check-in and check-out dates.");
      return;
    }
    
    setLoadingBooking(true);
    setTimeout(() => {
      setLoadingBooking(false);
      toast.success("Booking Request Confirmed! Check your email for details.");
    }, 1500);
  };

  return (
    <div className="bg-background dark:bg-darkBase min-h-screen pt-24 pb-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center text-sm text-gray-500 dark:text-gray-400">
          <Link to="/" className="hover:text-accent transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <Link to="/rooms" className="hover:text-accent transition-colors">Rooms</Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-primary dark:text-gray-200">{room.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Gallery & Details */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Image Gallery Slider */}
            <div className="space-y-4">
              <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden group shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    src={images[currentImageIndex]}
                    alt={`${room.name} - View ${currentImageIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Slider Controls */}
                {images.length > 1 && (
                  <>
                    <button onClick={prevImage} className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full transition-all">
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button onClick={nextImage} className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full transition-all">
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}
              </div>
              
              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex space-x-4 overflow-x-auto py-2">
                  {images.map((img, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${currentImageIndex === idx ? 'border-accent' : 'border-transparent opacity-60 hover:opacity-100'}`}
                    >
                      <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Room Header Info */}
            <div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <h1 className="text-4xl font-serifw font-bold text-primary dark:text-white">{room.name}</h1>
                <div className="flex items-center space-x-2 bg-accent/10 px-4 py-2 rounded-lg">
                  <Star className="w-6 h-6 text-accent fill-current" />
                  <span className="text-xl font-bold text-primary dark:text-white">{room.rating}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 text-gray-500 dark:text-gray-400 mb-8 pb-8 border-b border-gray-200 dark:border-white/10">
                <span className="flex items-center"><Users className="w-5 h-5 mr-2" /> Up to 4 Guests</span>
                <span className="flex items-center"><ShieldCheck className="w-5 h-5 mr-2" /> Free Cancellation</span>
              </div>

              {/* Description */}
              <div className="mb-10">
                <h3 className="text-2xl font-serifw font-bold text-primary dark:text-white mb-4">About this room</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                  {room.description}
                </p>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="text-2xl font-serifw font-bold text-primary dark:text-white mb-6">Room Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-6">
                  {room.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center text-gray-700 dark:text-gray-300">
                      <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Booking Widget */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 glass dark:glass-dark p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-white/10">
              <div className="mb-6 pb-6 border-b border-gray-200 dark:border-white/10">
                <span className="text-4xl font-bold text-primary dark:text-white">${room.price}</span>
                <span className="text-gray-500 dark:text-gray-400 font-medium ml-2">/ night</span>
              </div>

              <form onSubmit={handleBooking} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-primary dark:text-gray-300 mb-2 uppercase tracking-wide">
                    Check-in
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input 
                      type="date" 
                      required 
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-primary dark:text-white focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-primary dark:text-gray-300 mb-2 uppercase tracking-wide">
                    Check-out
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input 
                      type="date" 
                      required 
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-primary dark:text-white focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-primary dark:text-gray-300 mb-2 uppercase tracking-wide">
                    Guests
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <select 
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-primary dark:text-white focus:outline-none focus:border-accent transition-colors appearance-none"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex justify-between items-center font-bold text-lg text-primary dark:text-white">
                  <span>Total</span>
                  <span className="text-2xl">${room.price * (guests > 2 ? 1.5 : 1)}</span>
                </div>

                <button 
                  type="submit"
                  disabled={loadingBooking}
                  className="w-full py-4 bg-accent text-primary font-bold uppercase tracking-widest rounded-xl hover:bg-amber-400 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0"
                >
                  {loadingBooking ? 'Processing...' : 'Complete Booking'}
                </button>
              </form>
              
              <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
                You won't be charged yet.
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RoomDetails;
