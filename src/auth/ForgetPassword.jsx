import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Hotel, KeyRound } from 'lucide-react';
import { resetPassword } from '../utils/auth';

const ForgetPassword = () => {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [step, setStep] = useState(1); // 1: Email, 2: New Password
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    // In a real app we would send a code. Here we just move to step 2 if email format is ok.
    if(email) {
      setStep(2);
    }
  };

  const handleReset = (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    setTimeout(() => {
      const response = resetPassword(email, newPassword);
      setLoading(false);
      
      if (response.success) {
        setMessage(response.message);
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setError(response.message);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 -ml-20 -mt-20 w-96 h-96 rounded-full bg-accent/20 blur-3xl mix-blend-multiply opacity-70"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full space-y-8 glass-dark p-10 rounded-2xl z-10"
      >
        <div className="text-center">
          <Link to="/" className="inline-flex items-center space-x-2 text-white justify-center">
            <Hotel className="h-10 w-10 text-accent" />
            <span className="font-serifw text-3xl font-bold tracking-widest">LUXE</span>
          </Link>
          <h2 className="mt-6 text-2xl font-semibold text-white tracking-wide uppercase">
            Reset Password
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            {step === 1 ? "Enter your email to reset" : "Enter your new password"}
          </p>
        </div>

        {step === 1 ? (
          <form className="mt-8 space-y-6" onSubmit={handleEmailSubmit}>
            <div className="relative">
              <label className="sr-only">Email address</label>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="email"
                required
                className="appearance-none rounded-lg relative block w-full px-3 py-3 pl-10 border border-white/10 placeholder-gray-400 text-white bg-white/5 focus:outline-none focus:ring-2 focus:ring-accent sm:text-sm"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-primary bg-accent hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-accent uppercase tracking-widest transition-all shadow-lg"
            >
              Continue
            </button>
          </form>
        ) : (
          <form className="mt-8 space-y-6" onSubmit={handleReset}>
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-200 px-4 py-3 rounded-md text-sm text-center">
                {error}
              </div>
            )}
            {message && (
              <div className="bg-green-500/10 border border-green-500/50 text-green-200 px-4 py-3 rounded-md text-sm text-center">
                {message} Redirecting to login...
              </div>
            )}
            <div className="relative">
              <label className="sr-only">New Password</label>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <KeyRound className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="password"
                required
                className="appearance-none rounded-lg relative block w-full px-3 py-3 pl-10 border border-white/10 placeholder-gray-400 text-white bg-white/5 focus:outline-none focus:ring-2 focus:ring-accent sm:text-sm"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={loading || !!message}
              className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-primary bg-accent hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-accent uppercase tracking-widest transition-all shadow-lg disabled:opacity-70"
            >
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>
        )}

        <div className="text-center mt-4">
          <Link to="/login" className="text-sm font-medium text-gray-400 hover:text-accent transition-colors">
            Back to Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgetPassword;
