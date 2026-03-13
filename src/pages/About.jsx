import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="bg-background min-h-screen pt-24 pb-16">
      
      {/* Hero */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-24">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-primary/40 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1542314831-c6a4d27bfb8f?q=80&w=2000&auto=format&fit=crop" 
            alt="About Hotel" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serifw text-white font-bold mb-4 drop-shadow-md"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white font-light tracking-widest uppercase drop-shadow-sm"
          >
            The legacy of Luxe
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-accent font-bold tracking-[0.2em] uppercase text-sm">Since 1998</p>
            <h2 className="text-4xl font-serifw font-bold text-primary">Redefining Luxury Hospitality.</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Founded on the principles of unparalleled service and exquisite design, Luxe Hotel has been an oasis of comfort for decades. We believe that luxury is not just what you see, but how you feel from the moment you step through our doors.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Every detail of our property is meticulously curated to provide a sanctuary where modern elegance meets timeless tradition.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1000&auto=format&fit=crop" 
              alt="Hotel Interior" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
        </div>

        {/* Staff Section */}
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-accent uppercase tracking-[0.2em] font-bold text-sm mb-4"
          >
            The People
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-serifw font-bold text-primary mb-12"
          >
            Meet Our Leadership
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { name: "Alexander Pierce", role: "General Manager", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=500&auto=format&fit=crop" },
              { name: "Isabella Rossi", role: "Executive Chef", img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=500&auto=format&fit=crop" },
              { name: "Julian Vance", role: "Head of Concierge", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=500&auto=format&fit=crop" }
            ].map((staff, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative h-80 rounded-2xl overflow-hidden mb-6 shadow-lg">
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img 
                    src={staff.img} 
                    alt={staff.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <h3 className="text-2xl font-serifw font-bold text-primary mb-1">{staff.name}</h3>
                <p className="text-accent font-medium">{staff.role}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
