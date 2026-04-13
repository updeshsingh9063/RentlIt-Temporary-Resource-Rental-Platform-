import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setStatus('loading');
      await api.post('/auth/forgot-password', { email });
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/10 blur-[150px] rounded-full -z-10" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card max-w-lg w-full p-12 text-center"
      >
        <Link to="/login" className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-xs font-black uppercase tracking-widest mb-10">
          <ArrowLeft className="w-4 h-4" /> Back to Sign In
        </Link>
        
        <div className="w-20 h-20 bg-primary-500/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-primary-500/20">
          <Mail className="text-primary-400 w-8 h-8" />
        </div>

        <h1 className="text-4xl font-black text-white mb-4">Restore Access</h1>
        <p className="text-slate-500 font-medium mb-10">Enter your email address and we'll send you a recovery link to reset your password.</p>

        {status === 'success' ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 bg-green-500/10 border border-green-500/20 rounded-3xl"
          >
            <p className="text-green-400 font-bold mb-6">Discovery link sent! Please check your inbox.</p>
            <Link to="/login" className="btn-cinematic block w-full">
              <span>Return to Login</span>
            </Link>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <input
                type="email"
                required
                className="input-cinematic"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            
            <button 
              type="submit" 
              disabled={status === 'loading'}
              className="btn-cinematic w-full flex items-center justify-center gap-2 group"
            >
              <span>{status === 'loading' ? 'Encrypting...' : 'Send Recovery Link'}</span>
              <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
