import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import toast from 'react-hot-toast';

const Contact = () => {

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message Sent Successfully!");
    e.target.reset();
  };

  return (
    <div className="bg-background dark:bg-darkBase min-h-screen pt-24 pb-16 transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-accent uppercase tracking-[0.2em] font-bold text-sm mb-4"
          >
            Get In Touch
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serifw font-bold text-primary dark:text-gray-100 mb-6"
          >
            Contact Luxe Hotel
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg"
          >
            We are here to assist you with any inquiries or special requests.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Information & Map */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-12"
          >
            <div className="bg-white dark:bg-darkSurface p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 transition-colors duration-300">
              <h3 className="text-2xl font-serifw font-bold text-primary dark:text-white mb-8 px-2 border-l-4 border-accent">Information</h3>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-primary/5 dark:bg-white/5 p-4 rounded-full mr-6">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-primary dark:text-white mb-1">Address</h4>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">123 Ocean Drive, Paradise Island<br/>California, 90210 CA</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-primary/5 dark:bg-white/5 p-4 rounded-full mr-6">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-primary dark:text-white mb-1">Phone</h4>
                    <p className="text-gray-600 dark:text-gray-400">+1 (555) 123-4567<br/>+1 (555) 987-6543</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-primary/5 dark:bg-white/5 p-4 rounded-full mr-6">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-primary dark:text-white mb-1">Email</h4>
                    <p className="text-gray-600 dark:text-gray-400">reservations@luxehotel.com<br/>info@luxehotel.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Maps */}
            <div className="w-full relative shadow-xl rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800">
              <iframe
                src="https://www.google.com/maps?q=luxury+hotel&output=embed"
                className="w-full h-[400px] border-none"
                loading="lazy"
                title="Google Maps Embedded Hotel View"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="bg-primary dark:bg-darkSurface p-10 rounded-2xl shadow-2xl relative overflow-hidden transition-colors duration-300">
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-accent/20 blur-3xl mix-blend-multiply opacity-50"></div>
              
              <h3 className="text-3xl font-serifw font-bold text-white mb-2">Send us a message</h3>
              <p className="text-gray-400 mb-8">We will get back to you within 24 hours.</p>

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                  <input required name="name" type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all" placeholder="John Doe" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                  <input required name="email" type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all" placeholder="john@example.com" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                  <textarea required name="message" rows="5" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none" placeholder="How can we help you?"></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full flex justify-center items-center py-4 px-4 bg-accent text-primary font-bold uppercase tracking-widest rounded-lg transition-all hover:bg-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.2)] hover:shadow-[0_0_25px_rgba(245,158,11,0.4)]"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4 ml-2" />
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
