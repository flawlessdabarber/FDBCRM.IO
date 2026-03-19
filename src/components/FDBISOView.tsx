import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Layers, Undo2 } from 'lucide-react';

export const FDBISOView = () => {
  return (
    <div className="min-h-screen bg-brand-dark text-white p-8 font-sans selection:bg-brand-green selection:text-black">
      {/* Header */}
      <header className="max-w-[1800px] mx-auto mb-12 flex justify-between items-start">
        <div className="flex items-start gap-6">
          <motion.div
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <Link 
              to="/" 
              className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 hover:border-brand-green/50 hover:bg-brand-green/10 transition-all group relative overflow-hidden"
            >
              <motion.div 
                className="absolute inset-0 bg-brand-green/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <Undo2 className="text-white/40 group-hover:text-brand-green transition-all relative z-10" size={20} />
            </Link>
          </motion.div>
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter mb-1">
              FDB<span className="text-brand-green">ISO</span>
            </h1>
            <p className="text-white/40 uppercase tracking-[0.3em] text-[10px] font-bold">Independent Sales Operator</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1800px] mx-auto">
        <div className="glass-panel rounded-3xl p-8 border border-white/10 flex items-center justify-center min-h-[500px]">
          <div className="text-center">
            <div className="w-16 h-16 bg-brand-green/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-brand-green/20">
              <Layers className="text-brand-green" size={32} />
            </div>
            <h2 className="text-2xl font-black uppercase tracking-tighter mb-2">ISO Portal</h2>
            <p className="text-white/40 uppercase tracking-widest text-xs">Coming Soon</p>
          </div>
        </div>
      </main>
    </div>
  );
};
