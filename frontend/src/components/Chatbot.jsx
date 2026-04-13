import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles, Loader2, BookOpen, Zap, ShieldCheck, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../services/api';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', content: "Protocol initialized. I am your RentIt AI assistant. How can I facilitate your resource discovery today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/chat', { message: input, history: messages }).catch(err => {
        if (!err.response) {
          throw new Error('API Offline: Ensure the backend is running on port 5000.');
        }
        throw err;
      });
      setMessages(prev => [...prev, { role: 'bot', content: res.data.reply }]);
    } catch (err) {
      console.error('Chatbot error:', err.message);
      setMessages(prev => [...prev, { role: 'bot', content: `Neural link failure: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {/* Toggle Button */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-18 h-18 rounded-[28px] flex items-center justify-center shadow-2xl transition-all duration-500 relative ${
          isOpen ? 'bg-slate-900 rotate-90 border border-white/10' : 'bg-primary-600 shadow-primary-500/20'
        }`}
      >
        {isOpen ? <X className="text-white w-8 h-8" /> : <Zap className="text-white w-8 h-8 fill-white" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-primary-500"></span>
          </span>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-24 right-0 w-[420px] h-[650px] glass-card flex flex-col overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          >
            {/* Header */}
            <div className="bg-slate-950/80 p-8 border-b border-white/5 flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/20">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="font-black text-xl text-white flex items-center gap-2 tracking-tight">
                  Nexus AI <Sparkles className="w-4 h-4 text-primary-400" />
                </h3>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Neural Link Active</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 p-8 overflow-y-auto space-y-6 bg-slate-950/20 no-scrollbar">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-5 rounded-3xl text-sm font-medium leading-relaxed border ${
                    msg.role === 'user' 
                      ? 'bg-primary-600 border-primary-500 text-white rounded-br-none shadow-xl shadow-primary-900/20' 
                      : 'bg-slate-900/80 border-white/5 text-slate-300 rounded-bl-none'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-slate-900/80 border border-white/5 p-5 rounded-3xl rounded-bl-none flex items-center gap-3"
                  >
                    <div className="flex gap-1">
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Neural Sync...</span>
                  </motion.div>
                </div>
              )}
            </div>

            {/* Input Overlay */}
            <div className="p-8 bg-slate-950/80 border-t border-white/5">
              <form onSubmit={handleSend} className="relative">
                <input 
                  type="text" 
                  placeholder="Query the nexus..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl pl-6 pr-16 py-4 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary-500/30 transition-all font-medium"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <button 
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-400 hover:text-white transition-colors"
                >
                  <Send className="w-6 h-6" />
                </button>
              </form>
              
              <div className="flex gap-2 mt-6 overflow-x-auto pb-2 no-scrollbar">
                {[
                  { label: "Verify Protocol", icon: ShieldCheck },
                  { label: "Search Gear", icon: Search },
                  { label: "Owner FAQs", icon: BookOpen }
                ].map((act, i) => (
                  <button 
                    key={i}
                    onClick={() => setInput(act.label)} 
                    className="flex-shrink-0 flex items-center gap-2 text-[10px] font-black text-slate-500 border border-white/5 px-4 py-2 rounded-xl hover:border-primary-500/50 hover:text-white transition-all uppercase tracking-widest bg-white/2"
                  >
                    <span>{act.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Chatbot;
