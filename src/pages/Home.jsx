import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Star, Wine, Coffee, Wifi, Dumbbell, CarFront, HeartHandshake } from 'lucide-react';
import RoomCard from '../components/RoomCard';
import { roomsData } from '../data/rooms';

const testimonials = [
  { text: "Absolutely phenomenal experience. The attention to detail, the stunning views, and the incredible staff made our anniversary trip unforgettable.", author: "Eleanor & James, New York" },
  { text: "A true sanctuary. Every aspect of our stay exceeded expectations. The culinary experiences were out of this world.", author: "Marcus T., London" },
  { text: "We have traveled the globe, but the level of service and elegance here is unmatched. It feels like returning to a luxurious home.", author: "Sofia & Alejandro, Madrid" }
];

const Home = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Top 6 Featured Rooms
  const featuredRooms = roomsData.filter(room => room.featured).slice(0, 6);
  // Guarantee 6 rooms if not enough are featured
  const displayRooms = featuredRooms.length === 6 ? featuredRooms : roomsData.slice(0, 6);

  // Grid gallery images
  const galleryImages = [
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=800",
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800",
    "https://images.unsplash.com/photo-1542314831-c6a4d27bfb8f?q=80&w=800",
    "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=800",
    "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=800",
    "https://images.unsplash.com/photo-1444201983204-c43cbd584d93?q=80&w=800"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="bg-background dark:bg-darkBase min-h-screen transition-colors duration-300">
      
      {/* 1. Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-primary/40 dark:bg-black/60 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1542314831-c6a4d27bfb8f?q=80&w=2000&auto=format&fit=crop" 
            alt="Luxury Hotel" 
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serifw text-white font-bold tracking-tight mb-6 drop-shadow-lg"
          >
            Experience True <br/><span className="text-accent italic">Luxury.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg md:text-2xl text-gray-200 mb-10 font-light max-w-2xl mx-auto drop-shadow-md"
          >
            Discover a world of comfort, elegance, and unparalleled service at the heart of Paradise.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <Link 
              to="/rooms" 
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-primary font-bold text-sm uppercase tracking-widest hover:bg-amber-400 transition-all duration-300 shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:shadow-[0_0_30px_rgba(245,158,11,0.6)]"
            >
              Book Now
              <ChevronRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Featured Rooms Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-accent uppercase tracking-[0.3em] text-sm font-bold mb-4"
          >
            Discover
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-serifw text-primary dark:text-gray-100 font-bold"
          >
            Featured Accommodations
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayRooms.map((room, index) => (
            <RoomCard key={room.id} room={room} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/rooms" className="inline-flex items-center text-primary dark:text-white font-bold hover:text-accent dark:hover:text-accent transition-colors uppercase tracking-widest border-b-2 border-primary dark:border-white hover:border-accent dark:hover:border-accent pb-1">
            View All Rooms
          </Link>
        </div>
      </section>

      {/* 3. Luxury Experience Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-fixed">
          <div className="absolute inset-0 bg-primary/60 dark:bg-black/70 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1542314831-c6a4d27bfb8f?q=80&w=2000&auto=format&fit=crop" 
            alt="Luxury Spa Facility" 
            className="w-full h-full object-cover fixed-bg-fallback"
            style={{ attachment: "fixed" }}
          />
        </div>
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serifw text-white font-bold mb-8"
          >
            Immerse Yourself in <br/> Unrivaled Tranquility
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-lg text-gray-300 font-light leading-relaxed max-w-3xl mx-auto"
          >
            Beyond our stunning accommodations, Luxe offers an environment designed to completely rejuvenate your mind, body, and soul. Discover private oceanfront cabanas, tailored wellness programs, and an atmosphere of pure serenity.
          </motion.p>
        </div>
      </section>

      {/* 4. Hotel Services Section */}
      <section className="bg-primary dark:bg-black py-24 px-4 sm:px-6 lg:px-8 text-white relative overflow-hidden transition-colors duration-300">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full transform scale-150 translate-x-1/4">
            <path fill="#F59E0B" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.3,-46.3C90.8,-33.5,96.8,-18.1,95.5,-3.4C94.2,11.3,85.6,25.3,75.4,36.5C65.2,47.7,53.4,56.1,40.5,63.1C27.6,70.1,13.8,75.7,-0.7,77C-15.2,78.3,-30.4,75.3,-43.3,68.2C-56.2,61.1,-66.8,49.9,-75.4,36.5C-84,23.1,-90.6,7.5,-89.4,-7.6C-88.2,-22.7,-79.2,-37.3,-68.4,-48.6C-57.6,-59.9,-45,-67.9,-31.6,-74.6C-18.2,-81.3,-4,-86.7,5.5,-85C15,-83.3,30.6,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serifw font-bold mb-6"
            >
              Extraordinary Services
            </motion.h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We offer exclusive amenities to make your stay unforgettable. Enjoy world-class dining, spa treatments, and breathtaking views.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Wifi className="w-8 h-8"/>, title: "Free Wi-Fi", desc: "Stay connected anywhere." },
              { icon: <HeartHandshake className="w-8 h-8"/>, title: "Swimming Pool", desc: "Infinity edge pool with ocean views." },
              { icon: <Coffee className="w-8 h-8"/>, title: "Spa & Wellness", desc: "Award-winning treatments." },
              { icon: <Wine className="w-8 h-8"/>, title: "Restaurant", desc: "Michelin-starred dining experience." },
              { icon: <Dumbbell className="w-8 h-8"/>, title: "Gym", desc: "Fully equipped 24/7 fitness center." },
              { icon: <CarFront className="w-8 h-8"/>, title: "Valet Parking", desc: "Secure parking with EV charging." }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-xl hover:bg-white/10 transition-colors group text-center"
              >
                <div className="text-accent mb-6 transform group-hover:scale-110 transition-transform duration-300 flex justify-center">
                  {service.icon}
                </div>
                <h3 className="text-xl font-serifw font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Testimonials Slider */}
      <section className="py-24 px-4 bg-background dark:bg-darkBase relative overflow-hidden transition-colors duration-300">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mb-8"
          >
            {[1,2,3,4,5].map(star => <Star key={star} className="w-6 h-6 text-accent fill-current mx-1"/>)}
          </motion.div>
          
          <div className="relative h-48 md:h-32">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <h3 className="text-2xl md:text-3xl font-serifw text-primary dark:text-gray-200 leading-relaxed mb-6 italic px-8">
                  "{testimonials[currentTestimonial].text}"
                </h3>
                <p className="font-bold uppercase tracking-widest text-sm text-gray-500 dark:text-gray-400">
                  — {testimonials[currentTestimonial].author}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider controls */}
          <div className="flex justify-center mt-12 space-x-6">
            <button onClick={prevTestimonial} className="p-2 border border-primary dark:border-white/30 rounded-full text-primary dark:text-white hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-black transition-all">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={nextTestimonial} className="p-2 border border-primary dark:border-white/30 rounded-full text-primary dark:text-white hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-black transition-all">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Gallery Section */}
      <section className="pb-24 pt-12 px-2 sm:px-4 max-w-screen-2xl mx-auto">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serifw text-primary dark:text-gray-100 font-bold"
          >
            Luxe Gallery
          </motion.h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4">
          {galleryImages.map((src, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative aspect-square overflow-hidden rounded-xl group"
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <img 
                src={src} 
                alt={`Gallery ${idx + 1}`} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
