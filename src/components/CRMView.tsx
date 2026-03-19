import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  User, Building2, Phone, Mail, MapPin, 
  Briefcase, Hash, CreditCard, FileText, Calendar, 
  DollarSign, AlertCircle, Layers, PhoneCall, 
  ArrowUpRight, ArrowDownLeft, Gavel, FileSearch, 
  CheckSquare, Clock, Search, Filter, Plus, ChevronRight, Gauge, Undo2
} from 'lucide-react';

export const CRMView = () => {
  const [activeTab, setActiveTab] = useState('leads');

  const Card = ({ title, icon: Icon, children, className = "" }: any) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass-panel rounded-3xl p-6 border border-white/10 hover:border-brand-green/30 transition-all duration-500 ${className}`}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center border border-brand-green/20">
            <Icon className="text-brand-green" size={20} />
          </div>
          <h3 className="text-sm font-black uppercase tracking-widest text-white">{title}</h3>
        </div>
        <button className="text-white/20 hover:text-brand-green transition-colors">
          <Plus size={18} />
        </button>
      </div>
      {children}
    </motion.div>
  );

  const InputGroup = ({ label, value, icon: Icon }: any) => (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] uppercase font-bold text-white/30 tracking-widest ml-1">{label}</label>
      <div className="relative group">
        {Icon && <Icon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-brand-green transition-colors" />}
        <input 
          type="text" 
          defaultValue={value}
          className={`w-full bg-white/5 border border-white/10 rounded-xl py-2.5 ${Icon ? 'pl-10' : 'px-4'} pr-4 text-sm text-white font-medium focus:outline-none focus:border-brand-green/50 focus:bg-white/10 transition-all`}
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Back to Home Logo */}
      <div className="flex items-center mb-8">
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
        <div className="ml-4 flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-green rounded-lg flex items-center justify-center">
            <Layers className="text-black" size={18} />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase text-white">
            FDB<span className="text-brand-green">CRM</span>.IO
          </span>
        </div>
      </div>

      {/* Header Stats / Filters */}
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-green flex items-center justify-center shadow-lg shadow-brand-green/20">
            <Layers className="text-black" size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Lead Management</h2>
            <p className="text-xs text-white/40 font-medium uppercase tracking-widest">FDB CRM Pipeline</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 bg-white/5 p-1.5 rounded-2xl border border-white/10">
          {['leads', 'dialer', 'docs', 'courts'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === tab 
                  ? 'bg-brand-green text-black shadow-lg shadow-brand-green/20' 
                  : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* LEADS SECTION: Preliminary & Pre-qualification */}
        <div className="xl:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-8">
              <Card title="Preliminary Info" icon={User}>
                <div className="space-y-4">
                  <InputGroup label="Full Name" value="Johnathan Sterling" icon={User} />
                  <InputGroup label="Company" value="Sterling Logistics LLC" icon={Building2} />
                  <div className="grid grid-cols-2 gap-4">
                    <InputGroup label="Phone" value="(555) 123-4567" icon={Phone} />
                    <InputGroup label="Email" value="j.sterling@logistics.com" icon={Mail} />
                  </div>
                  <InputGroup label="Address" value="123 Industrial Way, Suite 400, Austin, TX 78701" icon={MapPin} />
                </div>
              </Card>

              {/* DIALER SECTION moved here */}
              <Card title="AI Dialer" icon={PhoneCall}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-brand-green/10 rounded-2xl border border-brand-green/20">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
                      <span className="text-xs font-bold text-white uppercase tracking-widest">Active Session</span>
                    </div>
                    <span className="text-xs font-mono text-brand-green">04:12</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button className="bg-brand-green text-black py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-green/80 transition-all">Start Dialing</button>
                    <button className="bg-white/5 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all border border-white/10">Call History</button>
                  </div>
                </div>
              </Card>
            </div>

            <Card title="Pre-Qualification" icon={CheckSquare}>
              <div className="grid grid-cols-2 gap-4">
                <InputGroup label="Industry" value="Transportation" icon={Briefcase} />
                <InputGroup label="State" value="TX" icon={MapPin} />
                <InputGroup label="EIN#" value="XX-XXXXXXX" icon={Hash} />
                <InputGroup label="Credit Score" value="720" icon={CreditCard} />
                <InputGroup label="EIN Letter" value="Verified" icon={FileText} />
                <InputGroup label="Date of Birth" value="05/12/1985" icon={Calendar} />
                <InputGroup label="SSN#" value="XXX-XX-XXXX" icon={Hash} />
                <InputGroup label="Start Date" value="01/15/2018" icon={Calendar} />
                <InputGroup label="Loan Amount" value="$250,000" icon={DollarSign} />
                <InputGroup label="Loan Type" value="MCA" icon={Layers} />
                <InputGroup label="Defaults" value="None" icon={AlertCircle} />
                <InputGroup label="Positions" value="1st" icon={Layers} />
              </div>
            </Card>
          </div>

          {/* BANK PARSE SECTION */}
          <Card title="Bank Parse" icon={FileSearch}>
            <div className="space-y-6">
              {/* Top Row: Revenue & Transfers */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <p className="text-[10px] uppercase text-white/40 mb-1">True Monthly Revenue</p>
                  <p className="text-xl font-black text-brand-green">$78,420</p>
                  <p className="text-[8px] text-white/20 uppercase mt-1">Excluding Transfers</p>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <p className="text-[10px] uppercase text-white/40 mb-1">Bank to Bank Transfers</p>
                  <p className="text-xl font-black text-white">$5,830</p>
                  <p className="text-[8px] text-white/20 uppercase mt-1">Internal Accounts</p>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <p className="text-[10px] uppercase text-white/40 mb-1">Negative Ending Balances</p>
                  <p className="text-xl font-black text-red-500">2</p>
                  <p className="text-[8px] text-white/20 uppercase mt-1">Last 4 Months</p>
                </div>
              </div>

              {/* Middle Row: Cash Advances & Payments */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <p className="text-[10px] uppercase text-white/40 mb-3 font-bold">Existing Cash Advances</p>
                  <div className="space-y-2">
                    {[
                      { name: 'Yellowstone Capital', payment: '$450/day', balance: '$12,400' },
                      { name: 'Forward Financing', payment: '$320/day', balance: '$8,200' }
                    ].map((adv) => (
                      <div key={adv.name} className="flex items-center justify-between p-2 bg-white/5 rounded-xl border border-white/5">
                        <div>
                          <p className="text-[10px] font-bold text-white uppercase">{adv.name}</p>
                          <p className="text-[9px] text-white/40">{adv.payment}</p>
                        </div>
                        <p className="text-xs font-black text-brand-green">{adv.balance}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <p className="text-[10px] uppercase text-white/40 mb-3 font-bold">Monthly Negative Balances</p>
                  <div className="grid grid-cols-4 gap-2">
                    {['Nov', 'Dec', 'Jan', 'Feb'].map((month, i) => (
                      <div key={month} className="text-center">
                        <p className="text-[8px] uppercase text-white/30 mb-1">{month}</p>
                        <div className={`h-1.5 rounded-full ${i % 2 === 0 ? 'bg-brand-green' : 'bg-red-500'}`} />
                        <p className={`text-[9px] mt-1 font-bold ${i % 2 === 0 ? 'text-white/40' : 'text-red-500'}`}>
                          {i % 2 === 0 ? 'OK' : 'NEG'}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                <p className="text-[10px] uppercase text-white/40 mb-2">Merchant Notes & PDF Parsing</p>
                <textarea 
                  className="w-full bg-transparent text-sm text-white/80 focus:outline-none min-h-[80px] resize-none"
                  placeholder="Enter notes on cash advances, min/max balances, and merchant priorities..."
                  defaultValue="Merchant has 2 existing positions. Primary priority is payment reduction. Bank statements show consistent deposits on Tuesdays and Thursdays."
                />
              </div>
            </div>
          </Card>

          {/* CREDIT PARSE SECTION - Moved to main column */}
          <Card title="Credit Parse" icon={Gauge}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Side: Animated Meter */}
              <div className="flex flex-col items-center justify-center p-8 bg-black/40 rounded-3xl border border-white/5 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-b from-brand-green/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <div className="relative w-72 h-36 mb-6">
                  <svg viewBox="0 0 200 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                    <defs>
                      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                      <filter id="needleGlow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="5" result="blur5"/>
                        <feGaussianBlur stdDeviation="10" result="blur10"/>
                        <feMerge>
                          <feMergeNode in="blur5"/>
                          <feMergeNode in="blur10"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    
                    {/* Gauge Segments - Recreated to match image precisely */}
                    <g filter="url(#glow)">
                      <path d="M20,100 A80,80 0 0,1 52,36" fill="none" stroke="#FF4E20" strokeWidth="22" strokeLinecap="butt" />
                      <path d="M54,34 A80,80 0 0,1 86,22" fill="none" stroke="#FFA534" strokeWidth="22" strokeLinecap="butt" />
                      <path d="M88,20 A80,80 0 0,1 112,20" fill="none" stroke="#E8E234" strokeWidth="22" strokeLinecap="butt" />
                      <path d="M114,22 A80,80 0 0,1 146,34" fill="none" stroke="#4CAF50" strokeWidth="22" strokeLinecap="butt" />
                      <path d="M148,36 A80,80 0 0,1 180,100" fill="none" stroke="#006432" strokeWidth="22" strokeLinecap="butt" />
                    </g>
                    
                    {/* Needle with enhanced animation */}
                    <motion.g
                      initial={{ rotate: -90 }}
                      animate={{ rotate: ((720 - 300) / (850 - 300)) * 180 - 90 }}
                      transition={{ 
                        duration: 3, 
                        ease: [0.34, 1.56, 0.64, 1], // Custom spring-like ease
                        delay: 0.5 
                      }}
                      style={{ 
                        originX: "100px", 
                        originY: "100px",
                        filter: 'drop-shadow(0 0 12px rgba(255, 255, 255, 0.6))'
                      }}
                    >
                      {/* Pulsating Glow Base */}
                      <motion.circle
                        cx="100"
                        cy="100"
                        r="15"
                        fill="white"
                        animate={{ 
                          opacity: [0.2, 0.6, 0.2],
                          scale: [1, 1.8, 1]
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        style={{ filter: 'blur(10px)' }}
                      />

                      {/* Needle Shadow */}
                      <line x1="100" y1="100" x2="100" y2="25" stroke="black" strokeWidth="5" strokeLinecap="round" opacity="0.3" transform="translate(2, 2)" />
                      
                      {/* Needle Body with Intense Glow */}
                      <path 
                        d="M96,100 L100,20 L104,100 Z" 
                        fill="white" 
                        filter="url(#needleGlow)"
                      />
                      
                      <circle cx="100" cy="100" r="8" fill="white" filter="url(#needleGlow)" />
                      <circle cx="100" cy="100" r="4" fill="black" />
                    </motion.g>
                  </svg>
                  
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 1.5, type: "spring" }}
                    >
                      <p className="text-4xl font-black text-white tracking-tighter drop-shadow-lg">720</p>
                      <div className="flex items-center justify-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
                        <p className="text-[10px] uppercase tracking-[0.4em] text-brand-green font-black">Excellent</p>
                      </div>
                    </motion.div>
                  </div>
                </div>

                <div className="w-full grid grid-cols-3 gap-3">
                  {[
                    { label: 'Experian', score: 718, trend: '+12' },
                    { label: 'TransUnion', score: 725, trend: '+5' },
                    { label: 'Equifax', score: 717, trend: '+8' }
                  ].map((bureau) => (
                    <div key={bureau.label} className="text-center p-3 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all">
                      <p className="text-[8px] uppercase text-white/40 mb-1 font-bold">{bureau.label}</p>
                      <p className="text-base font-black text-white">{bureau.score}</p>
                      <p className="text-[8px] text-brand-green font-bold">{bureau.trend}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Side: Detailed Credit Features */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Collections', value: '0', color: 'text-brand-green', detail: 'Clean Record' },
                  { label: 'Inquiries (6mo)', value: '2', color: 'text-yellow-500', detail: 'Low Impact' },
                  { label: 'CC Utilization', value: '12%', color: 'text-brand-green', detail: 'Ideal Range' },
                  { label: 'Late Payments', value: '0', color: 'text-brand-green', detail: 'Perfect History' },
                  { label: 'On-Time Pymts', value: '100%', color: 'text-brand-green', detail: '24 Month Avg' },
                  { label: 'Property', value: 'Owned', color: 'text-white', detail: 'Primary Residence' },
                  { label: 'Car Loan', value: 'Active', color: 'text-white', detail: 'Chase Auto' },
                  { label: 'Total Debt', value: '$12,400', color: 'text-white/60', detail: 'Revolving' },
                ].map((feature) => (
                  <div key={feature.label} className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-brand-green/30 transition-all group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight size={12} className="text-brand-green" />
                    </div>
                    <p className="text-[10px] uppercase text-white/30 mb-1 font-bold tracking-wider">{feature.label}</p>
                    <p className={`text-xl font-black ${feature.color} mb-1`}>{feature.value}</p>
                    <p className="text-[8px] text-white/20 uppercase font-bold tracking-widest">{feature.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar Sections */}
        <div className="space-y-8">
          {/* REQUIRED DOCS SECTION */}
          <Card title="Required Documents" icon={FileText}>
            <div className="space-y-2">
              {[
                { name: 'Bank Statements (4 Mo)', status: 'received' },
                { name: 'Driver\'s License', status: 'received' },
                { name: 'ZBL (Zero Balance Letter)', status: 'pending' },
                { name: 'Pay Off Letter', status: 'pending' },
                { name: 'YTD Financials', status: 'missing' },
                { name: 'MTD Financials', status: 'missing' },
                { name: 'Payment Reduction Letter', status: 'pending' },
                { name: 'Full Credit Report', status: 'received' }
              ].map((doc) => (
                <div key={doc.name} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 group hover:bg-white/10 transition-all">
                  <span className="text-[10px] font-bold text-white/60 uppercase tracking-wider">{doc.name}</span>
                  <div className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${
                    doc.status === 'received' ? 'bg-brand-green/20 text-brand-green' : 
                    doc.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' : 
                    'bg-red-500/20 text-red-500'
                  }`}>
                    {doc.status}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* FOLLOW UP SECTION moved under Required Docs */}
          <Card title="Follow Up" icon={Clock}>
            <div className="space-y-4">
              <div className="flex flex-col gap-4">
                <InputGroup label="Last Call Date/Time" value="03/06/2026 10:15 AM" icon={PhoneCall} />
                <InputGroup label="Next Follow Up" value="03/08/2026 02:30 PM" icon={Calendar} />
              </div>
              <button className="w-full bg-white/5 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all border border-white/10 flex items-center justify-center gap-2">
                <Calendar size={14} />
                Schedule Reminder
              </button>
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom Sections: Docs In/Out & Courts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card title="Docs In / Out" icon={ArrowUpRight}>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex items-center gap-3">
                <ArrowDownLeft className="text-brand-green" size={18} />
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-widest">Incoming Docs</p>
                  <p className="text-[10px] text-white/40">3 files received today</p>
                </div>
              </div>
              <button className="bg-brand-green text-black px-4 py-2 rounded-xl text-[8px] font-black uppercase tracking-widest hover:bg-brand-green/80 transition-all">
                send to processing
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex items-center gap-3">
                <ArrowUpRight className="text-brand-green" size={18} />
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-widest">Outgoing Contracts</p>
                  <p className="text-[10px] text-white/40">1 contract sent for signature</p>
                </div>
              </div>
              <button className="bg-white/5 text-white border border-white/10 px-4 py-2 rounded-xl text-[8px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                send to merchant
              </button>
            </div>
          </div>
        </Card>

        <Card title="Courts & Default Search" icon={Gavel}>
          <div className="space-y-4">
            <div className="p-4 bg-red-500/5 rounded-2xl border border-red-500/20">
              <div className="flex items-center gap-3 mb-3">
                <AlertCircle className="text-red-500" size={18} />
                <p className="text-xs font-bold text-white uppercase tracking-widest">Default Check</p>
              </div>
              <p className="text-[10px] text-white/60 leading-relaxed uppercase tracking-wider">
                Searching public records for defaults on cash advances, UCC filings, and active litigation.
              </p>
            </div>
            <button className="w-full bg-white/5 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all border border-white/10 flex items-center justify-center gap-2">
              <Search size={14} />
              Run Background Search
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};
