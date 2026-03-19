import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Check, AlertCircle } from 'lucide-react';
import { Lender, LoanType } from '../types';
import { MOCK_LENDERS } from '../constants';

export const LenderMatcher: React.FC = () => {
  const [revenue, setRevenue] = useState<number>(0);
  const [creditScore, setCreditScore] = useState<number>(0);
  const [loanType, setLoanType] = useState<LoanType | 'All'>('All');

  const matches = MOCK_LENDERS.filter(lender => {
    const revenueMatch = revenue >= lender.minRevenue;
    const creditMatch = creditScore >= lender.minCreditScore;
    const typeMatch = loanType === 'All' || lender.preferredLoanTypes.includes(loanType as LoanType);
    return revenueMatch && creditMatch && typeMatch;
  });

  return (
    <div className="glass-panel rounded-3xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-brand-green/10 rounded-lg">
          <Search className="text-brand-green" size={20} />
        </div>
        <h2 className="text-xl font-black tracking-tight uppercase">Lender Matcher</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 mb-6">
        <div className="space-y-1">
          <label className="text-[8px] font-black uppercase tracking-widest text-white/30">Monthly Revenue</label>
          <input
            type="number"
            value={revenue || ''}
            onChange={(e) => setRevenue(Number(e.target.value))}
            className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-brand-green"
            placeholder="$25,000"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[8px] font-black uppercase tracking-widest text-white/30">Credit Score</label>
          <input
            type="number"
            value={creditScore || ''}
            onChange={(e) => setCreditScore(Number(e.target.value))}
            className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-brand-green"
            placeholder="650"
          />
        </div>
      </div>

      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
        {matches.map((lender, idx) => (
          <motion.div
            key={lender.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-xl hover:border-brand-green/30 transition-colors"
          >
            <div>
              <h4 className="text-sm font-bold text-white">{lender.name}</h4>
              <p className="text-[8px] text-white/40 uppercase mt-1">Qualified Match</p>
            </div>
            <div className="text-brand-green">
              <Check size={16} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
