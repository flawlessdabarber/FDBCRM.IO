import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Layers, ArrowRight, Lock, Mail } from 'lucide-react';

interface LoginViewProps {
  title: string;
  redirectPath: string;
}

export const LoginView: React.FC<LoginViewProps> = ({ title, redirectPath }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    navigate(redirectPath);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col items-center justify-center relative overflow-hidden selection:bg-brand-green selection:text-black">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-green/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-green/5 rounded-full blur-[120px]" />
      </div>

      {/* Logo / Home Link */}
      <Link to="/" className="absolute top-8 left-8 z-20 flex items-center gap-2 group">
        <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
          <Layers className="text-black" size={20} />
        </div>
        <span className="text-2xl font-black tracking-tighter uppercase">
          FDB<span className="text-brand-green">CRM</span>.IO
        </span>
      </Link>

      {/* Login Form */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md px-6"
      >
        <div className="glass-panel rounded-3xl p-10 border border-white/10 shadow-2xl">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black uppercase tracking-tighter mb-2">
              {title.split(' ').map((word, i) => (
                <React.Fragment key={i}>
                  {i === 0 ? <span className="text-brand-green">{word}</span> : word}{' '}
                </React.Fragment>
              ))}
            </h1>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Secure Access Portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-white/60 ml-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="text-white/40" size={18} />
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-green focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                  placeholder="admin@fdbcrm.io"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-white/60 ml-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="text-white/40" size={18} />
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-green focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-brand-green text-black py-4 rounded-2xl text-[12px] font-black uppercase tracking-[0.2em] hover:bg-brand-green-bright hover:scale-[1.02] transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(34,197,94,0.3)]"
            >
              Authenticate
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="mt-8 text-center">
            <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-brand-green transition-colors">
              Forgot Password?
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
