import React from 'react';
import { motion } from 'motion/react';
import { Calculator, TrendingUp, TrendingDown } from 'lucide-react';
import { Deal } from '../types';

interface DealAnalysisProps {
  deals: Deal[];
}

export const DealAnalysis: React.FC<DealAnalysisProps> = ({ deals }) => {
  const activeDeals = deals.filter(d => d.status === 'Active' && d.propertyValue);

  return (
    <div className="glass-panel rounded-3xl p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-brand-green/10 rounded-lg">
          <Calculator className="text-brand-green" size={20} />
        </div>
        <h2 className="text-xl font-black tracking-tight uppercase">Deal Analysis <span className="text-brand-green/60 font-medium text-sm">LTV & DTI</span></h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {activeDeals.map((deal) => {
          const ltv = deal.propertyValue ? (deal.amount / deal.propertyValue) * 100 : 0;
          const dti = (deal.monthlyDebt && deal.monthlyIncome) ? (deal.monthlyDebt / deal.monthlyIncome) * 100 : 0;

          return (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-black/40 border border-white/5 rounded-2xl p-6 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Calculator size={48} />
              </div>
              
              <h3 className="text-sm font-black text-white mb-4 truncate">{deal.companyName}</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-end mb-1">
                    <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest">LTV Ratio</span>
                    <span className={`text-xs font-black ${ltv > 80 ? 'text-red-500' : 'text-brand-green'}`}>
                      {ltv.toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(ltv, 100)}%` }}
                      className={`h-full ${ltv > 80 ? 'bg-red-500' : 'bg-brand-green'}`}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-end mb-1">
                    <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest">DTI Ratio</span>
                    <span className={`text-xs font-black ${dti > 45 ? 'text-red-500' : 'text-brand-green'}`}>
                      {dti.toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(dti, 100)}%` }}
                      className={`h-full ${dti > 45 ? 'bg-red-500' : 'bg-brand-green'}`}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  {ltv < 70 ? <TrendingUp size={12} className="text-brand-green" /> : <TrendingDown size={12} className="text-red-500" />}
                  <span className="text-[8px] uppercase font-bold text-white/30 tracking-tighter">Risk Assessment</span>
                </div>
                <span className="text-[10px] font-black uppercase text-brand-green">
                  {ltv < 70 && dti < 35 ? 'Low Risk' : ltv > 85 || dti > 50 ? 'High Risk' : 'Moderate'}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
