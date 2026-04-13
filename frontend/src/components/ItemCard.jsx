import React from 'react';
import { MapPin, Star, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ItemCard = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link 
        to={`/item/${item._id}`}
        className="group relative block glass-card bg-slate-900/40 hover:bg-slate-900/60"
      >
        {/* Image Container */}
        <div className="relative aspect-[4/5] overflow-hidden">
          <img 
            src={item.images?.[0] || 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800'} 
            alt={item.name}
            className="w-full h-full object-cover grayscale-[0.2] transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 shadow-inner"
          />
          
          {/* Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
          
          {/* Top Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-white">
              {item.category}
            </span>
            {item.condition === 'new' && (
              <span className="px-3 py-1 bg-primary-500/20 backdrop-blur-md border border-primary-500/40 rounded-full text-[10px] font-black uppercase tracking-widest text-primary-400">
                Pristine
              </span>
            )}
          </div>

          {/* Action Button (Hover Only) */}
          <div className="absolute top-4 right-4 translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
            <div className="w-10 h-10 bg-white text-slate-950 rounded-full flex items-center justify-center shadow-2xl">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-6 relative">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors duration-300 line-clamp-1">
              {item.name}
            </h3>
          </div>
          
          <div className="flex items-center gap-1 text-slate-500 text-xs font-medium uppercase tracking-wider mb-4">
            <MapPin className="w-3 h-3 text-primary-500" />
            <span>{item.location.city}</span>
            <span className="mx-2 text-slate-700">•</span>
            <span className="text-primary-400 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> Secure
            </span>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-white/5">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-primary-400 text-primary-400" />
                <span className="text-sm font-bold text-white">{item.owner?.ratings?.average || '4.9'}</span>
              </div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Verified Owner</span>
            </div>
            
            <div className="flex flex-col items-end">
              <span className="text-2xl font-black text-white">${item.pricePerDay}</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase">per day</span>
            </div>
          </div>
        </div>

        {/* Hover Glow Effect */}
        <div className="absolute inset-0 border-2 border-primary-500/0 group-hover:border-primary-500/20 transition-all duration-500 rounded-3xl" />
      </Link>
    </motion.div>
  );
};

export default ItemCard;
