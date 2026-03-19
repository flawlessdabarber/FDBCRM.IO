import React from 'react';
import { motion } from 'motion/react';
import { Calendar, DollarSign, Clock, BarChart2, Info } from 'lucide-react';
import { Deal } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

import { formatCurrency } from '../utils/format';

interface PaymentTrackerProps {
  selectedDeal: Deal;
}

export const PaymentTracker: React.FC<PaymentTrackerProps> = ({ selectedDeal }) => {
  const factorRate = selectedDeal.factorRate || 1.499;
  const termDays = selectedDeal.termDays || 50;
  const totalPayback = selectedDeal.amount * factorRate;
  
  const dailyPay = totalPayback / termDays;
  const weeklyPay = dailyPay * 5;
  const monthlyPay = dailyPay * 20;
  const yearlyPay = dailyPay * 240;

  const chartData = [
    { name: 'Mon', amount: dailyPay },
    { name: 'Tue', amount: dailyPay },
    { name: 'Wed', amount: dailyPay },
    { name: 'Thu', amount: dailyPay },
    { name: 'Fri', amount: dailyPay },
  ];

  return (
    <div className="glass-panel rounded-3xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-brand-green/10 rounded-lg">
            <BarChart2 className="text-brand-green" size={20} />
          </div>
          <h2 className="text-xl font-black tracking-tight uppercase">Payment Flow: <span className="text-brand-green">{selectedDeal.companyName}</span></h2>
        </div>
      </div>

      {/* Payment Chart (Mon-Fri) */}
      <div className="h-40 w-full mb-6 bg-black/20 rounded-2xl p-4 border border-white/5 relative">
        <div className="absolute top-2 right-4 flex gap-2">
          <span className="text-[8px] font-bold text-white/20 uppercase tracking-widest">Mon-Fri Only</span>
        </div>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} 
            />
            <Tooltip 
              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
              contentStyle={{ backgroundColor: '#141414', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
              itemStyle={{ color: '#22c55e', fontSize: '12px', fontWeight: 'bold' }}
              formatter={(value: number) => [formatCurrency(value), 'Payment']}
            />
            <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
              {chartData.map((_, index) => (
                <Cell key={`cell-${index}`} fill="#22c55e" fillOpacity={0.8} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Payment Breakdown Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {[
          { label: 'Daily Pay', val: dailyPay, sub: '1 Day' },
          { label: 'Weekly Pay', val: weeklyPay, sub: '5 Days' },
          { label: 'Monthly Pay', val: monthlyPay, sub: '20 Days' },
          { label: 'Yearly Pay', val: yearlyPay, sub: '240 Days' },
        ].map((item) => (
          <div key={item.label} className="bg-white/5 border border-white/5 rounded-xl p-3">
            <p className="text-[8px] uppercase font-bold text-white/30 mb-1">{item.label}</p>
            <p className="text-sm font-black text-brand-green">{formatCurrency(item.val)}</p>
            <p className="text-[8px] text-white/20 mt-0.5">{item.sub}</p>
          </div>
        ))}
      </div>

      {/* Start to Finish Visualization */}
      <div className="flex-1 bg-black/40 rounded-2xl p-4 border border-white/5 flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-white/60">Payment Schedule</h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
            <span className="text-[8px] font-bold text-brand-green uppercase tracking-tighter">Live Tracking</span>
          </div>
        </div>

        <div className="relative flex-1 flex items-center px-4">
          {/* Progress Line */}
          <div className="absolute left-4 right-4 h-0.5 bg-white/5" />
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '40%' }}
            className="absolute left-4 h-0.5 bg-brand-green shadow-[0_0_10px_rgba(34,197,94,0.5)]"
          />

          {/* Payment Dots */}
          <div className="w-full flex justify-between relative z-10">
            {[
              { label: 'Start', pos: '0%' },
              { label: '25%', pos: '25%' },
              { label: '50%', pos: '50%' },
              { label: '75%', pos: '75%' },
              { label: 'Finish', pos: '100%' },
            ].map((point, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full border-2 border-brand-dark ${i <= 1 ? 'bg-brand-green' : 'bg-white/10'} relative`}>
                  {i === 2 && (
                    <div className="absolute inset-0 bg-brand-green rounded-full animate-ping opacity-75" />
                  )}
                </div>
                <span className="text-[8px] font-bold text-white/30 mt-2 uppercase tracking-tighter">{point.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="text-center">
            <p className="text-[8px] uppercase text-white/20">Months</p>
            <p className="text-xs font-bold text-white">{(termDays / 20).toFixed(1)}</p>
          </div>
          <div className="text-center">
            <p className="text-[8px] uppercase text-white/20">Weeks</p>
            <p className="text-xs font-bold text-white">{(termDays / 5).toFixed(1)}</p>
          </div>
          <div className="text-center">
            <p className="text-[8px] uppercase text-white/20">Days</p>
            <p className="text-xs font-bold text-white">{termDays}</p>
          </div>
        </div>
      </div>
    </div>
  );
};


