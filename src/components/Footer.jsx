import React from 'react';
import { Link } from 'react-router-dom';
import { Hotel, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand & Intro */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2 text-white">
              <Hotel className="h-8 w-8 text-accent" />
              <span className="font-serifw text-2xl font-bold tracking-wider">LUXE</span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Experience unparalleled luxury and breathtaking views. We provide world-class service to ensure your stay is unforgettable.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 border border-gray-700 hover:border-accent hover:text-accent transition-all rounded-full">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 border border-gray-700 hover:border-accent hover:text-accent transition-all rounded-full">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 border border-gray-700 hover:border-accent hover:text-accent transition-all rounded-full">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serifw text-xl text-white mb-6 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="hover:text-accent transition-colors">Our Story</Link></li>
              <li><Link to="/rooms" className="hover:text-accent transition-colors">Rooms & Suites</Link></li>
              <li><Link to="#" className="hover:text-accent transition-colors">Dining & Bar</Link></li>
              <li><Link to="#" className="hover:text-accent transition-colors">Spa & Wellness</Link></li>
            </ul>
          </div>

          {/* Policy & Support */}
          <div>
            <h3 className="font-serifw text-xl text-white mb-6 uppercase tracking-wider">Support</h3>
            <ul className="space-y-4">
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
              <li><Link to="#" className="hover:text-accent transition-colors">FAQ</Link></li>
              <li><Link to="#" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-accent transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serifw text-xl text-white mb-6 uppercase tracking-wider">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span>123 Ocean Drive,<br/>Paradise Island, CA 90210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span>reservations@luxehotel.com</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-gray-800 mt-16 pt-8 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} LUXE Hotels & Resorts. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed with Elegance.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
