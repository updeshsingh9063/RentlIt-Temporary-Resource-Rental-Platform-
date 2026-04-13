import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Lock, UserPlus, ShieldPlus, AlertCircle, ArrowRight } from 'lucide-react';
import useAuthStore from '../store/authStore';
import api from '../services/api';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'renter',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/register', formData);
      setAuth(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Identity creation failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden bg-[#020617]">
      {/* Cinematic Background Visuals */}
      <div className="absolute top-0 right-0 w-full h-full -z-10">
        <div className="absolute inset-0 bg-gradient-to-bl from-primary-500/10 via-transparent to-violet-500/10" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-500/5 blur-[150px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-card max-w-2xl w-full p-12"
      >
        <div className="text-center mb-12">
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="w-20 h-20 bg-primary-500/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-primary-500/20"
          >
            <ShieldPlus className="text-primary-400 w-10 h-10" />
          </motion.div>
          <h1 className="text-4xl font-black text-white mb-4 tracking-tighter">Create Identity.</h1>
          <p className="text-slate-500 font-medium">Join the premium resource sharing ecosystem.</p>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400 text-sm font-bold"
            >
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 w-5 h-5 group-focus-within:text-primary-400" />
                <input
                  type="text"
                  required
                  className="input-cinematic pl-16 text-sm"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Email Identity</label>
              <div className="relative group">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 w-5 h-5 group-focus-within:text-primary-400" />
                <input
                  type="email"
                  required
                  className="input-cinematic pl-16 text-sm"
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Secure Passphrase</label>
            <div className="relative group">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 w-5 h-5 group-focus-within:text-primary-400" />
              <input
                type="password"
                required
                className="input-cinematic pl-16 text-sm"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Protocol Role</label>
            <div className="grid grid-cols-2 gap-4">
              {['renter', 'owner'].map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setFormData({ ...formData, role })}
                  className={`py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border transition-all duration-300 ${
                    formData.role === role
                      ? 'bg-primary-500/20 border-primary-500 text-primary-400 shadow-lg shadow-primary-500/10'
                      : 'bg-slate-900 border-white/5 text-slate-500 hover:border-white/20'
                  }`}
                >
                  {role === 'renter' ? 'Access Services' : 'Provide Resources'}
                </button>
              ))}
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn-cinematic w-full h-16 mt-4 flex items-center justify-center gap-3 group"
          >
            <span>{loading ? 'Initializing...' : 'Synthesize Profile'}</span>
            {!loading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-slate-500 font-medium text-sm">
            Already recognized? {' '}
            <Link to="/login" className="text-primary-400 font-black uppercase tracking-widest text-xs hover:underline underline-offset-8">
              Resume Session
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
