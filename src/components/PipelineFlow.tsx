import React from 'react';
import { motion } from 'motion/react';

export const PipelineFlow: React.FC = () => {
  return (
    <div className="glass-panel rounded-3xl p-8 relative overflow-hidden h-full">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-green/60 mb-6">Pipeline Flow Reporting</p>
      
      <div className="relative flex items-center justify-between h-[300px]">
        {/* Source Node */}
        <div className="z-10">
          <div className="w-32 h-24 bg-white rounded-2xl flex flex-col items-center justify-center shadow-2xl">
            <div className="w-8 h-8 bg-brand-dark rounded-lg mb-2 flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-brand-green rounded-sm" />
            </div>
            <p className="text-[10px] font-black text-brand-dark uppercase">Origination</p>
            <p className="text-[8px] text-brand-dark/60">Increased by 120%</p>
          </div>
        </div>

        {/* Flow Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 128 150 C 250 150, 250 80, 400 80"
            stroke="url(#flowGrad)"
            strokeWidth="20"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2 }}
          />
          <motion.path
            d="M 128 150 C 250 150, 250 150, 400 150"
            stroke="url(#flowGrad)"
            strokeWidth="20"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.2 }}
          />
          <motion.path
            d="M 128 150 C 250 150, 250 220, 400 220"
            stroke="url(#flowGrad)"
            strokeWidth="20"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.4 }}
          />
        </svg>

        {/* Target Nodes */}
        <div className="flex flex-col gap-6 z-10">
          {[
            { label: 'Underwriting', value: '125,937', color: 'bg-brand-green/20 border border-brand-green/30' },
            { label: 'Approved', value: '523,137', color: 'bg-brand-green/40 border border-brand-green/30' },
            { label: 'Funded', value: '834,268', color: 'bg-brand-green border border-brand-green/30' },
          ].map((node, i) => (
            <motion.div
              key={i}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.2 }}
              className={`${node.color} w-48 p-4 rounded-2xl shadow-xl`}
            >
              <p className="text-[10px] font-bold text-white/70 uppercase">{node.label}</p>
              <p className="text-xl font-black text-white">{node.value}</p>
              <p className="text-[8px] text-white/50 mt-1">30% Monthly Increased</p>
            </motion.div>
          ))}
        </div>

        {/* Stats Column */}
        <div className="flex flex-col gap-8 ml-8">
          <div>
            <p className="text-[10px] text-white/30 uppercase">Current Status</p>
            <p className="text-lg font-bold">158,432,231</p>
          </div>
          <div>
            <p className="text-[10px] text-white/30 uppercase">Total Pipeline</p>
            <p className="text-lg font-bold">753,430</p>
          </div>
          <div>
            <p className="text-[10px] text-white/30 uppercase">Success Rate</p>
            <p className="text-lg font-bold text-brand-green">32%</p>
          </div>
        </div>
      </div>
    </div>
  );
};
