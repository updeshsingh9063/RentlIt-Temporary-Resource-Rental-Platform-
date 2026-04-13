import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, ShieldCheck, AlertCircle, ArrowRight, KeyRound } from 'lucide-react';
import api from '../services/api';

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passphrases do not match.');
      return;
    }

    try {
      setStatus('loading');
      setError('');
      await api.post(`/auth/reset-password/${token}`, { password });
      setStatus('success');
      setTimeout(() => navigate('/login'), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Protocol failure. Link may be expired.');
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden bg-[#020617]">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/10 blur-[150px] rounded-full -z-10" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card max-w-lg w-full p-12"
      >
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-primary-500/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-primary-500/20">
            <KeyRound className="text-primary-400 w-10 h-10" />
          </div>
          <h1 className="text-4xl font-black text-white mb-4 tracking-tighter">Set New Secret.</h1>
          <p className="text-slate-500 font-medium">Secure your identity with a high-entropy passphrase.</p>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, h: 0 }}
              animate={{ opacity: 1, h: 'auto' }}
              className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400 text-sm font-bold"
            >
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </motion.div>
          )}

          {status === 'success' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-6 bg-green-500/10 border border-green-500/20 rounded-2xl text-center"
            >
              <ShieldCheck className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <p className="text-green-400 font-black uppercase tracking-widest text-xs">Identity Restored</p>
              <p className="text-slate-400 text-sm mt-2">Redirecting to login portal...</p>
            </motion.div>
          )}
        </AnimatePresence>

        {status !== 'success' && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">New Passphrase</label>
              <div className="relative group">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 w-5 h-5 group-focus-within:text-primary-400" />
                <input
                  type="password"
                  required
                  className="input-cinematic pl-16"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Confirm Secret</label>
              <div className="relative group">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 w-5 h-5 group-focus-within:text-primary-400" />
                <input
                  type="password"
                  required
                  className="input-cinematic pl-16"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={status === 'loading'}
              className="btn-cinematic w-full h-16 mt-4 flex items-center justify-center gap-3 group"
            >
              <span>{status === 'loading' ? 'Encrypting...' : 'Update Identity Secret'}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        )}

        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <Link to="/login" className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors">
            Cancel Operation
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ResetPassword;
