import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, MapPin, User, ShieldCheck, 
  ArrowLeft, Star, ChevronRight, Info,
  Zap, Clock, Award, Hammer
} from 'lucide-react';
import api from '../services/api';
import useAuthStore from '../store/authStore';

const ItemDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const [item, setItem] = useState(null);
  const [bookingData, setBookingData] = useState({ startDate: '', endDate: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItem();
  }, [id]);

  const fetchItem = async () => {
    try {
      const res = await api.get(`/items/${id}`);
      setItem(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return navigate('/login');
    
    // Calculate total price
    const start = new Date(bookingData.startDate);
    const end = new Date(bookingData.endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    const totalPrice = diffDays * item.pricePerDay;

    try {
      await api.post('/bookings', { 
        itemId: id, 
        ...bookingData,
        totalPrice 
      });
      alert('Booking request sent to owner!');
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Booking failed');
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center">
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full" />
    </div>
  );

  if (!item) return <div className="text-white text-center py-20">Resource identity not found.</div>;

  return (
    <div className="min-h-screen bg-[#020617] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Navigation Breadcrumb */}
        <button onClick={() => navigate(-1)} className="group inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-xs font-black uppercase tracking-widest mb-12">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back To Discovery
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Visual Showcase */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="glass-card aspect-square relative overflow-hidden group">
              <img 
                src={item.images[0]} 
                alt={item.name} 
                className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute top-8 left-8">
                 <span className="px-5 py-2 bg-primary-500 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-2xl shadow-primary-500/50">
                   {item.category}
                 </span>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="glass-card aspect-square bg-slate-900/40 cursor-pointer overflow-hidden group">
                   <img 
                    src={item.images[0]} 
                    className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" 
                    alt="gallery"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Core Intel & Engagement */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-2 text-primary-400 font-black text-[10px] uppercase tracking-[0.3em] mb-4">
              <Zap className="w-4 h-4 fill-primary-400" /> High Performance Detected
            </div>
            
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-[0.9] tracking-tighter">
              {item.name}
            </h1>

            <div className="flex items-center gap-8 mb-10 pb-10 border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="flex text-primary-400">
                  <Star className="w-4 h-4 fill-primary-400" />
                  <Star className="w-4 h-4 fill-primary-400" />
                  <Star className="w-4 h-4 fill-primary-400" />
                  <Star className="w-4 h-4 fill-primary-400" />
                  <Star className="w-4 h-4 fill-primary-400" />
                </div>
                <span className="text-sm font-bold text-white">4.9/5.0</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-xs font-black uppercase tracking-widest">
                <MapPin className="w-4 h-4 text-primary-400" /> {item.location.city}
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-xs font-black uppercase tracking-widest">
                <Award className="w-4 h-4 text-primary-400" /> Verified
              </div>
            </div>

            <div className="space-y-8 mb-12">
              <p className="text-slate-400 leading-relaxed font-medium text-lg">
                {item.description}
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-slate-950/40 rounded-3xl border border-white/5 flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center border border-white/10">
                    <Clock className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Response</p>
                    <p className="text-sm font-bold text-white">Under 2 hours</p>
                  </div>
                </div>
                <div className="p-6 bg-slate-950/40 rounded-3xl border border-white/5 flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center border border-white/10">
                    <Hammer className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Condition</p>
                    <p className="text-sm font-bold text-white uppercase">{item.condition}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Acquisition Module */}
            <div className="mt-auto glass-card p-10 bg-gradient-to-br from-slate-900 to-slate-950 border-primary-500/20">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Rental Protocol</p>
                  <p className="text-5xl font-black text-white tracking-tighter">${item.pricePerDay}<span className="text-lg text-slate-500">/day</span></p>
                </div>
                <div className="text-right">
                  <span className="px-3 py-1 bg-green-500/10 text-green-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-green-500/20">
                    Available Now
                  </span>
                </div>
              </div>

              <form onSubmit={handleBooking} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Initiation</label>
                    <input 
                      type="date" 
                      required
                      className="input-cinematic text-xs"
                      onChange={(e) => setBookingData({...bookingData, startDate: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Termination</label>
                    <input 
                      type="date" 
                      required
                      className="input-cinematic text-xs"
                      onChange={(e) => setBookingData({...bookingData, endDate: e.target.value})}
                    />
                  </div>
                </div>

                <button type="submit" className="btn-cinematic w-full h-18 text-lg group">
                  <span className="flex items-center justify-center gap-3">
                    Initiate Transmission <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </form>
              
              <div className="mt-8 flex items-center justify-center gap-2 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-primary-500" /> Encrypted Transaction • Carbon Neutral Delivery
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;
