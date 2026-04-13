import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, LogIn, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import useAuthStore from '../store/authStore';
import api from '../services/api';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState('checking'); // checking, online, offline
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  useEffect(() => {
    checkHealth();
  }, []);

  const checkHealth = async () => {
    try {
      await api.get('/health');
      setApiStatus('online');
    } catch (err) {
      setApiStatus('offline');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (apiStatus === 'offline') {
      console.warn('Login attempted while system reported offline. Proceeding with caution.');
    }
    setError('');
    setLoading(true);
    try {
      console.log('Attempting login with:', formData.email);
      const res = await api.post('/auth/login', formData).catch(err => {
        if (!err.response) {
          throw new Error('Network Error: Ensure backend is running and CORS is allowed.');
        }
        throw err;
      });
      setAuth(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      console.error('Login error details:', err.response?.data || err.message);
      setError(err.response?.data?.message || err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden bg-[#020617]">
      {/* Cinematic Background Visuals */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/10 via-transparent to-violet-500/10" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/5 blur-[150px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-card max-w-xl w-full p-12"
      >
        <div className="text-center mb-12">
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="w-20 h-20 bg-primary-500/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-primary-500/20"
          >
            <ShieldCheck className="text-primary-400 w-10 h-10" />
          </motion.div>
          <h1 className="text-4xl font-black text-white mb-4 tracking-tighter">Welcome Back.</h1>
          <p className="text-slate-500 font-medium mb-4">Access your premium resource dashboard.</p>
          
          <div className="flex items-center justify-center gap-2">
            <div className={`w-2 h-2 rounded-full ${
              apiStatus === 'online' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 
              apiStatus === 'offline' ? 'bg-red-500' : 'bg-slate-700'
            }`} />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
              System {apiStatus}
            </span>
          </div>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400 text-sm font-bold"
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Identity</label>
            <div className="relative group">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 w-5 h-5 group-focus-within:text-primary-400 transition-colors" />
              <input
                type="email"
                required
                className="input-cinematic pl-16"
                placeholder="email@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500">Security</label>
              <Link to="/forgot-password" size="sm" className="text-xs font-black uppercase tracking-widest text-primary-400 hover:text-primary-300">
                Recovery?
              </Link>
            </div>
            <div className="relative group">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 w-5 h-5 group-focus-within:text-primary-400 transition-colors" />
              <input
                type="password"
                required
                className="input-cinematic pl-16"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn-cinematic w-full h-16 mt-4 flex items-center justify-center gap-3 group"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In To Account'}</span>
            {!loading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-slate-500 font-medium">
            New to the ecosystem? {' '}
            <Link to="/register" className="text-primary-400 font-black uppercase tracking-widest text-xs hover:underline underline-offset-8">
              Create Identity
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
