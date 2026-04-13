import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, MapPin, DollarSign, Camera, Tag, List, ChevronRight, Check } from 'lucide-react';
import api from '../services/api';

const AddItem = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Tools',
    pricePerDay: '',
    location: { city: '' },
    condition: 'excellent',
    images: [''],
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/items', formData);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      alert('Failed to list resource. Ensure you are logged in as an Owner.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-24 px-6 bg-[#020617] relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-primary-500/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-violet-500/5 blur-[120px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="mb-12">
          <h1 className="text-5xl font-black text-white mb-4 tracking-tighter">List Your Resource.</h1>
          <p className="text-slate-500 font-medium">Provide the details to synthesize your listing into the ecosystem.</p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Details */}
          <div className="lg:col-span-2 space-y-8">
            <div className="glass-card p-10 space-y-8">
              <div className="space-y-4">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                  <Package className="w-4 h-4" /> Resource Name
                </label>
                <input
                  type="text"
                  required
                  className="input-cinematic"
                  placeholder="e.g. Industrial Grade Pressure Washer"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="space-y-4">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                  <List className="w-4 h-4" /> Description
                </label>
                <textarea
                  required
                  rows="6"
                  className="input-cinematic resize-none"
                  placeholder="Describe the capabilities, features, and usage requirements..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                    <Tag className="w-4 h-4" /> Category
                  </label>
                  <select
                    className="input-cinematic"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    {['Tools', 'Gadgets', 'Equipment', 'Appliances', 'Party', 'Sports'].map(c => (
                      <option key={c} value={c} className="bg-slate-900">{c}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                    <Check className="w-4 h-4" /> Condition
                  </label>
                  <select
                    className="input-cinematic"
                    value={formData.condition}
                    onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                  >
                    {['new', 'excellent', 'good', 'fair'].map(c => (
                      <option key={c} value={c} className="bg-slate-900">{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Details */}
          <div className="space-y-8">
            <div className="glass-card p-10 space-y-8">
              <div className="space-y-4">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                  <DollarSign className="w-4 h-4" /> Daily Rate
                </label>
                <div className="relative">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold">$</span>
                  <input
                    type="number"
                    required
                    className="input-cinematic pl-12"
                    placeholder="25"
                    value={formData.pricePerDay}
                    onChange={(e) => setFormData({ ...formData, pricePerDay: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> City Location
                </label>
                <input
                  type="text"
                  required
                  className="input-cinematic"
                  placeholder="e.g. New York"
                  value={formData.location.city}
                  onChange={(e) => setFormData({ ...formData, location: { city: e.target.value } })}
                />
              </div>

              <div className="space-y-4">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                  <Camera className="w-4 h-4" /> Image URL
                </label>
                <input
                  type="url"
                  required
                  className="input-cinematic"
                  placeholder="https://images.unsplash.com..."
                  value={formData.images[0]}
                  onChange={(e) => setFormData({ ...formData, images: [e.target.value] })}
                />
                <p className="text-[10px] text-slate-500 font-medium italic">Use high-resolution gear photos for better ranking.</p>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="btn-cinematic w-full h-16 flex items-center justify-center gap-2"
              >
                <span>{loading ? 'Synthesizing...' : 'Finalize Listing'}</span>
                {!loading && <ChevronRight className="w-5 h-5" />}
              </button>
            </div>

            <div className="p-8 bg-primary-500/5 rounded-3xl border border-primary-500/10">
              <h4 className="text-sm font-black text-white mb-2 uppercase tracking-widest">Listing Protocol</h4>
              <ul className="space-y-3">
                {[
                  "Verified owners only",
                  "Secure payment escrow",
                  "Identity protection",
                  "24/7 Support coverage"
                ].map((txt, i) => (
                  <li key={i} className="text-xs text-slate-500 flex items-center gap-2 font-medium">
                    <div className="w-1 h-1 bg-primary-500 rounded-full" /> {txt}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default AddItem;
