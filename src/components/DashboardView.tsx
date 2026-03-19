import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, CreditCard, Plus, Search, Copy, Check, X, Globe, Activity, BarChart3, Bot, Sparkles, Undo2 } from 'lucide-react';
import { DealCard } from './DealCard';
import { LenderMatcher } from './LenderMatcher';
import { PaymentTracker } from './PaymentFlow';
import { FinancialStats } from './FinancialStats';
import { PipelineFlow } from './PipelineFlow';
import { DealAnalysis } from './DealAnalysis';
import { ClockWidget, WeatherWidget } from './HeaderWidgets';
import { MOCK_DEALS } from '../constants';
import { Deal, DealStatus } from '../types';
import { formatCurrency } from '../utils/format';

export const DashboardView = () => {
  const [deals, setDeals] = useState(MOCK_DEALS);
  const [selectedDealId, setSelectedDealId] = useState<string>(MOCK_DEALS[0].id);
  const [aiDraft, setAiDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const selectedDeal = deals.find(d => d.id === selectedDealId) || deals[0];

  const handleStatusToggle = (id: string) => {
    setDeals(prev => prev.map(deal => {
      if (deal.id === id) {
        const newStatus = deal.status === DealStatus.KILLED ? DealStatus.ACTIVE : DealStatus.KILLED;
        return { ...deal, status: newStatus };
      }
      return deal;
    }));
    setSelectedDealId(id);
  };

  const handleCopy = () => {
    if (aiDraft) {
      navigator.clipboard.writeText(aiDraft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const generateDraft = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setAiDraft(`Subject: Commercial Loan Proposal - ${selectedDeal.companyName}\n\nDear Lender,\n\nWe are pleased to present a commercial financing opportunity for ${selectedDeal.companyName}. Based on our initial analysis, the project demonstrates strong fundamentals with an LTV of ${selectedDeal.propertyValue ? ((selectedDeal.amount / selectedDeal.propertyValue) * 100).toFixed(1) : 'N/A'}% and a DTI of ${selectedDeal.monthlyDebt && selectedDeal.monthlyIncome ? ((selectedDeal.monthlyDebt / selectedDeal.monthlyIncome) * 100).toFixed(1) : 'N/A'}%.\n\nKey Highlights:\n- Loan Amount: ${formatCurrency(selectedDeal.amount)}\n- Property Value: ${selectedDeal.propertyValue ? formatCurrency(selectedDeal.propertyValue) : 'N/A'}\n- Monthly Income: ${selectedDeal.monthlyIncome ? formatCurrency(selectedDeal.monthlyIncome) : 'N/A'}\n\nPlease let us know if you would like to review the full documentation package.\n\nBest regards,\nFDB OS AI Assistant`);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-green selection:text-black">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 w-full h-16 glass-panel border-b border-white/5 z-50 flex items-center justify-between px-8">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-brand-green/30 shadow-lg shadow-brand-green/20 group-hover:border-brand-green transition-colors">
              <img 
                src="https://ais-pre-qam6u2t5xeetbgenn6mkm4-61894694767.us-east5.run.app/broker_bw.jpg" 
                alt="FDB Icon" 
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-lg font-black tracking-tighter uppercase group-hover:text-brand-green transition-colors">FDB<span className="text-brand-green">OS</span></h1>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            {['AI Marketing', 'AI Dialer', 'Book of Business', 'Lender Matrix'].map(item => (
              <button key={item} className="text-[10px] uppercase font-bold text-white/40 hover:text-white transition-colors tracking-widest">
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden xl:flex items-center gap-4 mr-4">
            <ClockWidget />
            <WeatherWidget />
          </div>
          <div className="flex flex-col items-end">
            <span className="text-sm font-black uppercase tracking-widest text-white">James Nials</span>
            <span className="text-xs font-bold uppercase tracking-tighter text-brand-green">Senior Sales Broker</span>
          </div>
          <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-brand-green/30 shadow-xl shadow-brand-green/20">
            <img 
              src="https://ais-pre-qam6u2t5xeetbgenn6mkm4-61894694767.us-east5.run.app/broker_bw.jpg" 
              alt="James Nials" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="pt-24 pb-12 px-8 max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Quadrant 1: Financial Statistics */}
          <FinancialStats deals={deals} />

          {/* Quadrant 2: AI Assistant Card */}
          <div className="glass-panel rounded-3xl p-8 relative overflow-hidden flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-green/60 mb-1">Intelligence Hub</p>
                <h2 className="text-2xl font-black text-white">AI Broker Assistant</h2>
              </div>
              <Bot className="text-brand-green" size={24} />
            </div>
            
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-black/40 rounded-2xl border border-white/5 relative group">
              <div className="absolute inset-0 bg-gradient-to-b from-brand-green/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="w-20 h-20 bg-brand-green/10 rounded-full flex items-center justify-center mb-6 relative"
              >
                <div className="absolute inset-0 bg-brand-green/20 rounded-full blur-xl animate-pulse" />
                <Sparkles className="text-brand-green relative z-10" size={32} />
              </motion.div>

              <h3 className="text-lg font-bold mb-2">Drafting for {selectedDeal.companyName}</h3>
              <p className="text-xs text-white/40 max-w-xs mb-8 leading-relaxed">
                I can help you draft professional lender proposals, merchant updates, and risk assessments based on your current pipeline.
              </p>

              <button 
                onClick={generateDraft}
                disabled={isGenerating}
                className="w-full max-w-xs py-4 bg-brand-green text-black font-black uppercase tracking-widest rounded-xl hover:bg-brand-green-bright transition-all shadow-lg shadow-brand-green/20 disabled:opacity-50"
              >
                {isGenerating ? "Analyzing Data..." : "Generate Proposal Draft"}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6">
              {[
                { label: 'Drafts Created', val: '24' },
                { label: 'Lender Match', val: '98%' },
                { label: 'Time Saved', val: '12h' },
              ].map(stat => (
                <div key={stat.label} className="text-center">
                  <p className="text-[8px] uppercase text-white/30 mb-1">{stat.label}</p>
                  <p className="text-xs font-bold text-brand-green">{stat.val}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quadrant 3: Projects Status Reporting (Sankey Flow) */}
          <PipelineFlow />

          {/* Quadrant 4: Deal Analysis (LTV/DTI) */}
          <DealAnalysis deals={deals} />

          {/* Additional Operations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:col-span-2">
            <PaymentTracker selectedDeal={selectedDeal} />
            <LenderMatcher />
          </div>
        </div>

        {/* Bottom Pipeline Section */}
        <section className="mt-12">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-black tracking-tighter uppercase">Live Pipeline <span className="text-brand-green">Feed</span></h3>
            <div className="flex gap-4">
              <button className="bg-brand-green text-black px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-brand-green-bright transition-all shadow-lg shadow-brand-green/20">
                New Commercial App
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {deals.slice(0, 4).map(deal => (
              <div 
                key={deal.id} 
                className={`transition-all ${selectedDealId === deal.id ? 'ring-2 ring-brand-green ring-offset-4 ring-offset-brand-dark rounded-2xl' : ''}`}
              >
                <DealCard deal={deal} onStatusToggle={handleStatusToggle} />
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* AI Draft Modal */}
      <AnimatePresence>
        {aiDraft && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-brand-dark/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-panel rounded-3xl p-8 max-w-2xl w-full shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-brand-green" />
              
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-brand-green/10 rounded-lg flex items-center justify-center">
                    <Check className="text-brand-green" size={18} />
                  </div>
                  <h3 className="text-xl font-bold">AI Proposal Draft</h3>
                </div>
                <button onClick={() => setAiDraft(null)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                  <X size={20} className="text-white/40" />
                </button>
              </div>

              <div className="bg-black/40 border border-white/5 rounded-2xl p-6 mb-6 font-mono text-sm leading-relaxed text-white/80 whitespace-pre-wrap max-h-[400px] overflow-y-auto">
                {aiDraft}
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={handleCopy}
                  className="flex-1 flex items-center justify-center gap-2 bg-brand-green text-black font-black py-4 rounded-2xl hover:bg-brand-green-bright transition-all"
                >
                  {copied ? <Check size={20} /> : <Copy size={20} />}
                  {copied ? 'Copied to Clipboard' : 'Copy Draft'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
