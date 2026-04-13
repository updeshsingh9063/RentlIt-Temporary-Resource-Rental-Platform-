import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Search, User, LogIn, Menu, Bell, Hexagon, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ItemDetails from './pages/ItemDetails';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import AddItem from './pages/AddItem';
import Chatbot from './components/Chatbot';
import useAuthStore from './store/authStore';
import { AnimatePresence } from 'framer-motion';

function Navbar() {
  const { isAuthenticated, logout, user } = useAuthStore();

  return (
    <nav className="glass-nav px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20 group-hover:rotate-12 transition-transform duration-500">
            <Zap className="text-white w-6 h-6 fill-white" />
          </div>
          <span className="text-2xl font-black text-white tracking-tighter">RentIt</span>
        </Link>

        <div className="hidden lg:flex flex-1 max-w-lg mx-12">
          <div className="relative w-full group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 group-focus-within:text-primary-400 transition-colors" />
            <input 
              type="text" 
              placeholder="Discover resources..." 
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/5 rounded-2xl focus:outline-none focus:ring-1 focus:ring-primary-500/50 focus:bg-white/10 transition-all text-sm text-white placeholder:text-slate-600"
            />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-8 mr-4">
            <Link to="/" className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors">Marketplace</Link>
            {isAuthenticated && (
              <Link to="/add-item" className="text-xs font-black uppercase tracking-widest text-primary-400 hover:text-primary-300 transition-colors">List Gear</Link>
            )}
          </div>

          <div className="flex items-center gap-4 border-l border-white/10 pl-6">
            {isAuthenticated ? (
              <>
                <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-primary-500 rounded-full border-2 border-[#020617]"></span>
                </button>
                <Link to="/dashboard" className="flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-primary-400 font-black text-xs group-hover:border-primary-500/50 transition-all">
                    {user?.name?.charAt(0)}
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-xs font-black text-white leading-none mb-1">{user?.name}</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">{user?.role}</p>
                  </div>
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors">Sign In</Link>
                <Link to="/register" className="px-6 py-3 bg-white text-slate-950 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-200 transition-all shadow-xl shadow-white/5">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

function App() {
  const [isInitializing, setIsInitializing] = React.useState(true);

  React.useEffect(() => {
    // Simulate high-performance system initialization
    const timer = setTimeout(() => setIsInitializing(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <AnimatePresence mode="wait">
        {isInitializing ? (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[1000] bg-[#020617] flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-8"
            >
              <div className="w-24 h-24 bg-primary-500 rounded-[32px] flex items-center justify-center shadow-[0_0_50px_rgba(34,211,238,0.2)]">
                <Zap className="text-white w-12 h-12 fill-white" />
              </div>
              <div className="text-center">
                <h2 className="text-4xl font-black text-white tracking-widest uppercase mb-4">RentIt.</h2>
                <div className="w-64 h-1 bg-white/5 rounded-full overflow-hidden relative">
                  <motion.div 
                    initial={{ left: '-100%' }}
                    animate={{ left: '100%' }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-primary-500 to-transparent"
                  />
                </div>
                <p className="mt-4 text-[10px] font-black uppercase tracking-[0.5em] text-slate-500">Initializing Ecosystem...</p>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div 
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen flex flex-col"
          >
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password/:token" element={<ResetPassword />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/add-item" element={<AddItem />} />
                <Route path="/item/:id" element={<ItemDetails />} />
              </Routes>
            </main>
            <footer className="py-12 border-t border-white/5 bg-slate-950 text-center">
              <p className="text-slate-600 text-xs font-bold uppercase tracking-[0.3em]">© 2026 RentIt Ecosystem. All rightsReserved.</p>
            </footer>
            <Chatbot />
          </motion.div>
        )}
      </AnimatePresence>
    </Router>
  );
}

export default App;
