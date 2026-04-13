import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, Calendar, DollarSign, Settings, User, 
  Clock, CheckCircle, XCircle, Plus, ChevronRight,
  TrendingUp, CreditCard, Box
} from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import useAuthStore from '../store/authStore';

const Dashboard = () => {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState(user?.role === 'owner' ? 'listings' : 'rentals');
  const [data, setData] = useState({ listings: [], rentals: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      if (user?.role === 'owner') {
        const res = await api.get('/items/owner');
        setData({ ...data, listings: res.data });
      } else {
        const res = await api.get('/bookings/my-rentals');
        setData({ ...data, rentals: res.data });
      }
    } catch (err) {
      console.error('Dashboard fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpgrade = async () => {
    try {
      setLoading(true);
      const res = await api.put('/auth/upgrade');
      // Update local store and reload
      useAuthStore.getState().setAuth(res.data.user, localStorage.getItem('token'));
      window.location.reload(); 
    } catch (err) {
      alert('Upgrade protocol failed. Try again later.');
    } finally {
      setLoading(false);
    }
  };

  const tabs = user?.role === 'owner' 
    ? [ { id: 'listings', label: 'My Resources', icon: Box }, { id: 'earnings', label: 'Global Earnings', icon: DollarSign } ]
    : [ { id: 'rentals', label: 'Active Rentals', icon: Calendar }, { id: 'history', label: 'Transaction History', icon: Clock } ];

  return (
    <div className="min-h-screen bg-[#020617] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-5xl font-black text-white mb-4 tracking-tighter">Command Center.</h1>
            <p className="text-slate-500 font-medium tracking-wide">
              Welcome back, <span className="text-white font-bold">{user?.name}</span>. Managing your ecosystem.
            </p>
          </motion.div>

          <div className="flex bg-slate-900/50 p-1.5 rounded-2xl border border-white/5 backdrop-blur-md">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                  activeTab === tab.id 
                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20' 
                    : 'text-slate-500 hover:text-white'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            { label: 'System Status', value: 'Optimized', icon: TrendingUp, color: 'text-green-400' },
            { label: user?.role === 'owner' ? 'Active Listings' : 'Total Rentals', value: user?.role === 'owner' ? data.listings.length : '12', icon: Box, color: 'text-primary-400' },
            { label: 'Security Level', value: 'Tier 3', icon: ShieldPlus, color: 'text-violet-400' }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 flex items-center justify-between group"
            >
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">{stat.label}</p>
                <p className={`text-2xl font-black ${stat.color} tracking-tighter`}>{stat.value}</p>
              </div>
              <div className="w-12 h-12 bg-slate-950 rounded-2xl flex items-center justify-center border border-white/5 transition-transform group-hover:scale-110">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="glass-card min-h-[500px] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-violet-500 to-cyan-500 opacity-50" />
          
          <div className="p-10">
            {activeTab === 'listings' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-black text-white tracking-tighter">Your Resource Inventory</h2>
                  <Link to="/add-item" className="btn-cinematic !py-3 flex items-center gap-2">
                    <Plus className="w-4 h-4" /> <span>Deploy New Resource</span>
                  </Link>
                </div>

                {loading ? (
                   <div className="space-y-4 animate-pulse">
                     {[1,2,3].map(i => <div key={i} className="h-24 bg-slate-900 rounded-3xl" />)}
                   </div>
                ) : data.listings.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4">
                    {data.listings.map((item) => (
                      <div key={item._id} className="p-6 bg-slate-950/40 rounded-3xl border border-white/5 flex items-center justify-between hover:border-primary-500/20 transition-all group">
                        <div className="flex items-center gap-6">
                          <img src={item.images[0]} className="w-16 h-16 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all" />
                          <div>
                            <h4 className="font-bold text-white text-lg">{item.name}</h4>
                            <p className="text-slate-500 text-xs font-medium uppercase tracking-widest">{item.category} • ${item.pricePerDay}/day</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-8">
                          <div className="text-right hidden sm:block">
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Status</p>
                            <p className="text-xs font-bold text-green-400 uppercase">Operational</p>
                          </div>
                          <Link to={`/item/${item._id}`} className="p-3 bg-slate-900 rounded-xl text-slate-400 hover:text-white transition-colors">
                            <ChevronRight className="w-5 h-5" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 opacity-50">
                    <Package className="w-12 h-12 mx-auto mb-4 text-slate-600" />
                    <p className="font-bold uppercase tracking-widest text-xs">No active resources found in inventory.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'rentals' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-black text-white tracking-tighter mb-8 italic text-gradient inline-block">Transmission Active</h2>
                
                {user?.role === 'renter' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-8 p-10 bg-gradient-to-br from-primary-600/20 to-violet-600/20 border border-primary-500/30 rounded-[40px] relative overflow-hidden group"
                  >
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                      <div>
                        <h3 className="text-3xl font-black text-white mb-2 tracking-tighter">Become a Partner.</h3>
                        <p className="text-slate-400 text-sm font-medium max-w-md">Upgrade your identity to Owner and start earning from your idle assets. Our secure protocol manages everything.</p>
                      </div>
                      <button 
                        onClick={handleUpgrade}
                        className="px-10 py-5 bg-white text-slate-950 font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-primary-400 hover:text-white transition-all shadow-2xl shadow-primary-500/20"
                      >
                        Initiate Upgrade
                      </button>
                    </div>
                    {/* Background Glow */}
                    <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary-500/10 blur-[100px] rounded-full group-hover:bg-primary-500/20 transition-all duration-700" />
                  </motion.div>
                )}

                <div className="text-center py-20 border-2 border-dashed border-white/5 rounded-3xl">
                  <Clock className="w-10 h-10 mx-auto text-slate-700 mb-4" />
                  <p className="text-slate-500 font-medium">No live rental transmissions currently detected.</p>
                </div>
              </div>
            )}
            
            {(activeTab === 'earnings' || activeTab === 'history') && (
              <div className="flex flex-col items-center justify-center py-32 space-y-6">
                <div className="w-24 h-24 bg-primary-500/10 rounded-[40px] flex items-center justify-center border border-primary-500/20">
                  <CreditCard className="w-10 h-10 text-primary-400" />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-white mb-2">Financial Protocol Locked</h3>
                  <p className="text-slate-500 text-sm max-w-xs mx-auto">Transactions for {user?.name} are being encrypted. Connect your Stripe identity to view global analytics.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
