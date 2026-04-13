import { Link } from "react-router-dom";
import React, { useState, useEffect } from 'react';
import { Search, Filter, SlidersHorizontal, Sparkles, ArrowDown, Zap, Globe, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ItemCard from '../components/ItemCard';
import api from '../services/api';

const categories = [
  'All', 'Tools', 'Gadgets', 'Equipment', 'Appliances', 'Party', 'Sports'
];

const Home = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    fetchItems();
  }, [activeCategory]);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const categoryParam = activeCategory !== 'All' ? `?category=${activeCategory}` : '';
      const res = await api.get(`/items${categoryParam}`);
      setItems(res.data);
    } catch (err) {
      console.error('Failed to fetch items:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#020617]">
      {/* Cinematic Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Visuals */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/50 to-slate-950 z-10" />
          <motion.img
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.4 }}
            transition={{ duration: 2, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1540317580114-ed684c11ff9a?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover grayscale-[0.5]"
            alt="Hero Background"
          />
        </div>

        <div className="relative z-20 text-center px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-primary-500/10 text-primary-400 text-xs font-black uppercase tracking-[0.2em] border border-primary-500/20 mb-8 backdrop-blur-xl"
          >
            <Sparkles className="w-4 h-4" />
            <span>The Future of Ownership is Sharing</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="text-6xl md:text-8xl font-black text-white mb-8 leading-[0.9] tracking-tighter"
          >
            RENT THE <br />
            <span className="text-gradient">EXTRAORDINARY.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto font-medium leading-relaxed"
          >
            Access a world-class catalog of premium equipment and high-end gear.
            No maintenance. No storage. Just pure experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <button
              onClick={() => document.getElementById('marketplace').scrollIntoView({ behavior: 'smooth' })}
              className="btn-cinematic h-16 group"
            >
              <span>Explore The Collection</span>
            </button>
            <Link to="/add-item" className="h-16 px-10 rounded-2xl border border-white/10 text-white font-bold hover:bg-white/5 transition-all backdrop-blur-md flex items-center justify-center gap-2 group">
              List Your Gear <Zap className="w-4 h-4 group-hover:text-primary-400 transition-colors" />
            </Link>
          </motion.div>
        </div>

        {/* Floating Icons for cinematic depth */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-slate-500 animate-bounce cursor-pointer">
          <span className="text-[10px] font-black uppercase tracking-widest">Scroll to discover</span>
          <ArrowDown className="w-4 h-4" />
        </div>
      </section>

      {/* Trust Bar */}
      <div className="border-y border-white/5 bg-slate-950/50 backdrop-blur-md py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: Shield, text: "Secured Transactions" },
            { icon: Globe, text: "City-wide Coverage" },
            { icon: Zap, text: "Instant Approval" },
            { icon: Sparkles, text: "Premium Quality" }
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-center gap-3 text-slate-500 hover:text-white transition-colors">
              <item.icon className="w-5 h-5 text-primary-500" />
              <span className="text-xs font-bold uppercase tracking-widest">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Marketplace Section */}
      <div id="marketplace" className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Curated Gear.</h2>
            <p className="text-slate-500 font-medium">Browse high-performance resources optimized for your specific needs.</p>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all duration-500 border ${activeCategory === cat
                  ? 'bg-primary-500 border-primary-400 text-white shadow-lg shadow-primary-500/20'
                  : 'bg-slate-900/50 text-slate-500 border-white/5 hover:border-white/20'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid with AnimatePresence */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="product-grid"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="glass-card h-[450px] animate-pulse bg-slate-900/40"></div>
              ))}
            </motion.div>
          ) : items.length > 0 ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="product-grid"
            >
              {items.map((item, index) => (
                <ItemCard key={item._id} item={item} index={index} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-32 glass-card border-dashed"
            >
              <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-white/5">
                <Search className="text-slate-500 w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">No results found</h3>
              <p className="text-slate-500 mb-8">Try adjusting your filters or category selection.</p>
              <button
                onClick={() => setActiveCategory('All')}
                className="text-primary-400 font-black uppercase tracking-widest text-xs hover:text-primary-300 underline underline-offset-8"
              >
                Reset Discovery
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Cinematic Call to Action */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="glass-card relative overflow-hidden p-16 flex flex-col items-center text-center">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540317580114-ed684c11ff9a?auto=format&fit=crop&q=80')] bg-cover opacity-10 grayscale scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950" />

          <div className="relative z-10">
            <h2 className="text-5xl font-black text-white mb-6">Earn from your idle gear.</h2>
            <p className="text-slate-400 mb-10 max-w-xl mx-auto font-medium">Turn your equipment into an asset. Join our curated list of owners and start earning today with secure insurance coverage.</p>
            <Link to="/register" className="btn-cinematic h-16 inline-flex items-center">
              <span>Become a Partner</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
