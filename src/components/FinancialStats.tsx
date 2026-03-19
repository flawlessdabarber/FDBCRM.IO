import React from 'react';
import { motion } from 'motion/react';
import { format } from 'date-fns';
import { Deal, DealStatus } from '../types';
import { AnimatedNumber } from './AnimatedNumber';

import { formatCurrency } from '../utils/format';

interface FinancialStatsProps {
  deals: Deal[];
}

export const FinancialStats: React.FC<FinancialStatsProps> = ({ deals }) => {
  const currentMonth = format(new Date(), 'MMMM yyyy');
  const REVENUE_GOAL = 10000000000; // 10 Billion
  
  // Calculate achieved revenue ONLY from KILLED deals as requested
  const achievedRevenue = deals
    .filter(d => d.status === DealStatus.KILLED || d.status === DealStatus.DIED)
    .reduce((sum, d) => sum + d.amount, 0);
  
  const progressPercentage = (achievedRevenue / REVENUE_GOAL) * 100;
  const commission = achievedRevenue * 0.03; // 3% commission

  return (
    <div className="glass-panel rounded-3xl p-8 relative overflow-hidden">
      <div className="flex justify-between items-start mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-green/60 mb-1">Month of {currentMonth}</p>
          <h2 className="text-4xl font-black text-white">
            <AnimatedNumber value={achievedRevenue} prefix="$" useAbbreviation={true} />
          </h2>
          <p className="text-xs text-white/40 mt-1">Revenue Goal: {formatCurrency(REVENUE_GOAL)}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-brand-green">
            <AnimatedNumber value={progressPercentage} suffix="%" decimals={1} />
          </p>
          <p className="text-[10px] uppercase text-white/30 tracking-widest">Goal Progress</p>
        </div>
      </div>

      <div className="flex items-center justify-center py-10 relative">
        {/* Circular Progress */}
        <div className="relative w-48 h-48">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="80"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-white/5"
            />
            <motion.circle
              cx="96"
              cy="96"
              r="80"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray="502.4"
              initial={{ strokeDashoffset: 502.4 }}
              animate={{ strokeDashoffset: 502.4 * (1 - Math.min(progressPercentage, 100) / 100) }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="text-brand-green"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-black text-white">
              <AnimatedNumber value={progressPercentage} suffix="%" decimals={0} />
            </span>
            <span className="text-[10px] uppercase tracking-widest text-white/40">Achieved</span>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-brand-green rounded-full"
              style={{
                top: '50%',
                left: '50%',
                transform: `rotate(${i * 30}deg) translateY(-110px)`
              }}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="bg-white/5 rounded-xl p-4 border border-white/5">
          <p className="text-[10px] uppercase text-white/40 mb-1">Projected Revenue</p>
          <p className="text-xl font-bold text-brand-green">
            <AnimatedNumber value={achievedRevenue * 1.2} prefix="$" useAbbreviation={true} />
          </p>
        </div>
        <div className="bg-white/5 rounded-xl p-4 border border-white/5">
          <p className="text-[10px] uppercase text-white/40 mb-1">Broker Commissions</p>
          <p className="text-xl font-bold text-white">
            <AnimatedNumber value={commission} prefix="$" useAbbreviation={true} />
          </p>
        </div>
      </div>
    </div>
  );
};


