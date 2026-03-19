import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Deal, DealStatus } from '../types';
import { FileText, CheckCircle, XCircle, Clock, DollarSign } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import confetti from 'canvas-confetti';

import { formatCurrency } from '../utils/format';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface DealCardProps {
  deal: Deal;
  onStatusToggle: (id: string) => void;
}

export const DealCard: React.FC<DealCardProps> = ({ deal, onStatusToggle }) => {
  const isKilled = deal.status === DealStatus.KILLED || deal.status === DealStatus.DIED;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent selecting the deal when just toggling status
    
    if (deal.status !== DealStatus.KILLED) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#22c55e', '#00ff00', '#ffffff']
      });
    }

    onStatusToggle(deal.id);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      onClick={handleToggle}
      className={cn(
        "relative overflow-hidden glass-panel rounded-2xl p-5 transition-all hover:bg-white/5 cursor-pointer group border-l-4",
        isKilled ? "border-red-500/50 grayscale opacity-60" : "border-brand-green/50"
      )}
    >
      <AnimatePresence>
        {isKilled && (
          <motion.div
            initial={{ scale: 2, rotate: -45, opacity: 0 }}
            animate={{ 
              scale: 1, 
              rotate: -12, 
              opacity: 1,
              x: [0, -5, 5, -5, 5, 0],
            }}
            transition={{
              scale: { duration: 0.2 },
              x: { duration: 0.4, delay: 0.2, repeat: 2 }
            }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute top-4 right-4 z-10 bg-red-600 text-white font-black px-4 py-1 rounded shadow-lg text-xl uppercase tracking-tighter pointer-events-none"
          >
            {deal.status}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-base font-black text-white tracking-tight">{deal.companyName}</h3>
          <p className="text-[10px] text-white/40 uppercase tracking-widest">{deal.merchantName}</p>
        </div>
        <div className="bg-brand-green/20 px-2 py-0.5 rounded text-[8px] font-black text-brand-green uppercase tracking-tighter border border-brand-green/20">
          {deal.loanType}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="space-y-1">
          <p className="text-[8px] uppercase tracking-widest text-white/20 font-bold">Docs Status</p>
          <div className="flex items-center gap-2">
            <div className={cn("w-1.5 h-1.5 rounded-full", deal.docsStatus === 'In' ? "bg-brand-green" : "bg-white/10")} />
            <span className="text-[10px] font-bold text-white/70">Docs {deal.docsStatus}</span>
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-[8px] uppercase tracking-widest text-white/20 font-bold">Offer Value</p>
          <span className="text-[10px] font-bold text-brand-green truncate">{deal.lenderOffer}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-white/5">
        <div className="text-[8px] text-white/20 font-mono">
          ID: {deal.id.padStart(4, '0')}
        </div>
        <div className="text-lg font-black text-white">
          {formatCurrency(deal.amount)}
        </div>
      </div>
    </motion.div>
  );
};
