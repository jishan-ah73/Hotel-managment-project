import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { MailCheck, Hotel, Pin } from 'lucide-react';
import { verifyEmail } from '../utils/auth';
import toast from 'react-hot-toast';

const VerifyEmail = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Pre-fill email from signup if passed in location state
    if (location.state && location.state.email) {
      setEmail(location.state.email);
    }
  }, [location.state]);

  const handleVerify = (e) => {
    e.preventDefault();
    
    if (!otp || otp.length !== 4) {
      toast.error("Please enter a valid 4-digit OTP.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const response = verifyEmail(email, otp);
      setLoading(false);
      
      if (response.success) {
        setSuccess(true);
        toast.success(response.message);
        setTimeout(() => navigate('/login'), 2000);
      } else {
        toast.error(response.message);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent/10 blur-3xl opacity-70"></div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full space-y-8 glass-dark p-10 rounded-2xl z-10 text-center border border-white/10 dark:border-white/5"
      >
        <div className="flex justify-center">
          <div className="h-20 w-20 bg-accent/20 rounded-full flex items-center justify-center">
            <MailCheck className="h-10 w-10 text-accent" />
          </div>
        </div>
        
        <div>
          <h2 className="mt-6 text-2xl font-semibold text-white tracking-wide uppercase">
            Verify Your Email
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Please enter your registered email and the 4-digit OTP sent to you.
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleVerify}>
          <div className="space-y-4 text-left">
            <div className="relative">
              <label className="text-sm text-gray-300 ml-1 mb-1 block">Email</label>
              <input
                type="email"
                required
                className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-white/10 placeholder-gray-400 text-white bg-white/5 focus:outline-none focus:ring-2 focus:ring-accent sm:text-sm"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            
            <div className="relative">
              <label className="text-sm text-gray-300 ml-1 mb-1 block">One-Time Password (OTP)</label>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none mt-7">
                <Pin className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                required
                maxLength={4}
                className="appearance-none rounded-lg relative block w-full px-3 py-3 pl-10 border border-white/10 placeholder-gray-400 text-white bg-white/5 focus:outline-none focus:ring-2 focus:ring-accent text-center tracking-[0.5em] text-xl font-bold font-sans"
                placeholder="••••"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-primary bg-accent hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-accent uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.5)] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? 'Verifying...' : 'Verify Email'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
          <Link to="/login" className="font-medium text-white hover:text-accent transition-colors">
            Back to Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default VerifyEmail;
