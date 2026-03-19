import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { GoogleGenAI, Modality } from "@google/genai";
import { 
  User, 
  FileText, 
  XCircle, 
  Banknote, 
  RefreshCcw, 
  History, 
  Activity, 
  Layers, 
  ArrowUpRight,
  Undo2,
  Zap,
  Plus,
  Send,
  Mic,
  MicOff,
  PhoneForwarded,
  UserPlus,
  Calendar,
  CheckCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Deal, LoanType, DealStatus } from '../types';
import { PaymentTracker } from './PaymentFlow';

const SectionHeader = ({ title, icon: Icon, size = "text-xs" }: { title: string, icon: any, size?: string }) => (
  <div className="flex items-center gap-3 mb-4">
    <div className="w-8 h-8 rounded-lg bg-brand-green/10 flex items-center justify-center border border-brand-green/20">
      <Icon className="text-brand-green" size={16} />
    </div>
    <h3 className={`${size} font-black uppercase tracking-[0.2em] text-white/80`}>{title}</h3>
  </div>
);

const HorizontalSection = ({ title, icon, height = "h-32" }: { title: string, icon: any, height?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={`glass-panel rounded-3xl p-6 mb-6 ${height} flex flex-col justify-between group hover:border-brand-green/30 transition-all duration-500`}
  >
    <div className="flex justify-between items-start">
      <SectionHeader title={title} icon={icon} />
      <ArrowUpRight className="text-white/10 group-hover:text-brand-green transition-colors" size={18} />
    </div>
    <div className="flex items-end justify-between">
      <div className="h-1 w-24 bg-white/5 rounded-full overflow-hidden">
        <div className="h-full bg-brand-green/30 w-1/3" />
      </div>
      <span className="text-[10px] uppercase font-bold text-white/20 tracking-widest">Data Pending</span>
    </div>
  </motion.div>
);

const AudioVisualizer = ({ isActive = false }: { isActive?: boolean }) => (
  <div className="flex items-center justify-center gap-1.5 h-16 w-full px-2">
    {[...Array(36)].map((_, i) => (
      <motion.div
        key={i}
        animate={isActive ? {
          height: [10, 60, 20, 50, 10],
          backgroundColor: ['#22c55e', '#ffffff', '#22c55e'],
        } : {
          height: [10, 40, 15, 35, 10],
        }}
        transition={{
          duration: isActive ? 0.6 : 1.2,
          repeat: Infinity,
          delay: i * 0.03,
          ease: "easeInOut"
        }}
        className={`w-1.5 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.6)] ${isActive ? 'bg-white' : 'bg-brand-green'}`}
      />
    ))}
  </div>
);

const Spark = ({ i }: { i: number }) => {
  const angle = (i / 12) * Math.PI * 2;
  const velocity = 50 + Math.random() * 100;
  
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
      animate={{ 
        scale: [0, 1.5, 0], 
        opacity: [0, 1, 0],
        x: Math.cos(angle) * velocity,
        y: Math.sin(angle) * velocity,
      }}
      transition={{ 
        duration: 0.6, 
        repeat: Infinity,
        repeatDelay: Math.random() * 0.5,
        ease: "easeOut"
      }}
      className="absolute w-1 h-1 bg-white rounded-full blur-[1px] z-[60]"
    />
  );
};

export const ClientDBView = () => {
  const [killedItStatus, setKilledItStatus] = useState<'pending' | 'funded' | 'failed'>('pending');
  const [offerAmount, setOfferAmount] = useState(250000);
  const [loanTabs, setLoanTabs] = useState([{ id: 1, label: 'Loan 1' }]);
  const [activeTab, setActiveTab] = useState(1);

  const currentLoanDeal: Deal = {
    id: `loan-${activeTab}`,
    companyName: 'Global Logistics Corp',
    merchantName: 'Robert Harrison',
    loanType: activeTab === 1 ? LoanType.MCA : activeTab === 2 ? LoanType.TERM_LOAN : LoanType.LINE_OF_CREDIT,
    docsStatus: 'In',
    lenderOffer: 'Active',
    status: DealStatus.ACTIVE,
    amount: activeTab === 1 ? 150000 : activeTab === 2 ? 250000 : 75000,
    createdAt: new Date().toISOString(),
    factorRate: activeTab === 1 ? 1.35 : activeTab === 2 ? 1.12 : 1.42,
    termDays: activeTab === 1 ? 180 : activeTab === 2 ? 360 : 120,
  };

  const [isLive, setIsLive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedRenewalLoan, setSelectedRenewalLoan] = useState<string | null>(null);
  const [selectedTimeZone, setSelectedTimeZone] = useState('EST');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getBankStage = () => {
    const estDate = new Date(currentTime.toLocaleString("en-US", { timeZone: "America/New_York" }));
    const hour = estDate.getHours();
    const minute = estDate.getMinutes();
    const timeInMinutes = hour * 60 + minute;

    if (timeInMinutes >= 480 && timeInMinutes <= 840) return 'open'; // 8:00 AM - 2:00 PM
    if (timeInMinutes > 840 && timeInMinutes <= 1080) return 'closing'; // 2:01 PM - 6:00 PM
    return 'closed'; // 6:01 PM onwards, and before 8:00 AM
  };

  const getCountdown = () => {
    const estDate = new Date(currentTime.toLocaleString("en-US", { timeZone: "America/New_York" }));
    const hour = estDate.getHours();
    const minute = estDate.getMinutes();
    const second = estDate.getSeconds();
    const timeInMinutes = hour * 60 + minute;
    const timeInSeconds = hour * 3600 + minute * 60 + second;

    let targetSeconds = 0;
    if (timeInMinutes >= 480 && timeInMinutes <= 840) {
      targetSeconds = 14 * 3600 + 60; // 2:01:00 PM
    } else if (timeInMinutes > 840 && timeInMinutes <= 1080) {
      targetSeconds = 18 * 3600 + 60; // 6:01:00 PM
    } else {
      targetSeconds = timeInMinutes < 480 ? 8 * 3600 : (24 + 8) * 3600; // 8:00:00 AM
    }

    const diff = targetSeconds - timeInSeconds;
    const h = Math.floor(diff / 3600);
    const m = Math.floor((diff % 3600) / 60);
    const s = diff % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const currentStage = getBankStage();

  const stageConfig = {
    open: {
      text: 'Bank Open',
      color: 'text-brand-green',
      borderColor: 'border-brand-green',
      bgColor: 'bg-brand-green/10',
      glowColor: 'rgba(34,197,94,0.6)',
      duration: 3,
      timeText: {
        EST: '8:00 AM - 2:00 PM',
        CST: '7:00 AM - 1:00 PM',
        MST: '6:00 AM - 12:00 PM',
        PST: '5:00 AM - 11:00 AM'
      }
    },
    closing: {
      text: 'Bank Closing',
      color: 'text-white',
      borderColor: 'border-white',
      bgColor: 'bg-white/10',
      glowColor: 'rgba(255,255,255,0.6)',
      duration: 3,
      timeText: {
        EST: '2:01 PM - 6:00 PM',
        CST: '1:01 PM - 5:00 PM',
        MST: '12:01 PM - 4:00 PM',
        PST: '11:01 AM - 3:00 PM'
      }
    },
    closed: {
      text: 'Bank is Closed',
      color: 'text-red-500',
      borderColor: 'border-red-500',
      bgColor: 'bg-red-500/10',
      glowColor: 'rgba(239,68,68,0.6)',
      duration: 3,
      timeText: {
        EST: '6:30 PM - 7:00 PM',
        CST: '5:30 PM - 6:00 PM',
        MST: '4:30 PM - 5:00 PM',
        PST: '3:30 PM - 4:00 PM'
      }
    }
  };
  
  const mockOffers = [
    { id: 1, loanType: 'Revenue', programType: 'MCA', lender: 'Strategic Funding', oa: 150000, sr: 1.35, pb: 202500, t: '6 Months', dp: 1687.50, epb: '10% Discount' },
    { id: 2, loanType: 'Credit', programType: 'Business Term', lender: 'BlueVine', oa: 250000, sr: 1.12, pb: 280000, t: '12 Months', dp: 1166.67, epb: 'None' },
    { id: 3, loanType: 'Property', programType: 'SBA', lender: 'Celtic Bank', oa: 500000, sr: 1.08, pb: 540000, t: '120 Months', dp: 225.00, epb: 'Standard' },
    { id: 4, loanType: 'Revenue', programType: 'LOC', lender: 'Fundbox', oa: 75000, sr: 1.42, pb: 106500, t: '24 Weeks', dp: 887.50, epb: '5% Discount' },
    { id: 5, loanType: 'Credit', programType: 'MCA', lender: 'Forward Financing', oa: 120000, sr: 1.38, pb: 165600, t: '8 Months', dp: 1035.00, epb: '8% Discount' },
  ];

  const [offers, setOffers] = useState(mockOffers.slice(0, 3));

  const getDaysFromTerm = (term: string) => {
    const num = parseInt(term);
    if (term.toLowerCase().includes('month')) return num * 30;
    if (term.toLowerCase().includes('week')) return num * 7;
    if (term.toLowerCase().includes('year')) return num * 365;
    return num;
  };

  const renewalSlides = offers.map((offer, index) => {
    const termDays = getDaysFromTerm(offer.t);
    const hasDiscount = offer.epb !== 'None';
    // Mock days left: first offer is past due, others are upcoming
    const daysLeft = index === 0 ? -5 : index * 15 + 10;
    return {
      id: offer.id,
      title: `${offer.lender} ${offer.programType}`,
      termDays: termDays,
      daysLeft: daysLeft,
      amount: offer.oa,
      highlight: hasDiscount || daysLeft <= 0,
      desc: hasDiscount ? `Early Pay: ${offer.epb}` : 'Standard Renewal',
    };
  });

  const activeSlide = renewalSlides[currentSlide] || renewalSlides[0];
  const isAlertDay = activeSlide?.highlight || false;

  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const sessionRef = useRef<any>(null);
  const audioWorkletNodeRef = useRef<AudioWorkletNode | null>(null);
  const nextStartTimeRef = useRef(0);

  const renewals = [
    { id: 1, type: 'MCA', amount: 85000, status: 'Eligible', date: '2024-04-15' },
    { id: 2, type: 'Term', amount: 120000, status: 'Pending', date: '2024-05-20' }
  ];

  const paymentTracker = {
    totalPaid: 45200,
    remaining: 157300,
    nextPayment: '2024-03-15',
    status: 'On Time',
    liquidity: 88
  };

  const declines = [
    { id: 1, reason: 'Late payments on previous MCA (Jan 2024)', category: 'Defaults' },
    { id: 2, reason: 'Unresolved NSF in Feb statement', category: 'Defaults' },
    { id: 3, reason: 'High utilization on personal cards (92%)', category: 'Credit' },
    { id: 4, reason: 'Recent hard pulls (6 in last 30 days)', category: 'Credit' }
  ];

  const addOffer = () => {
    const nextOffer = mockOffers[offers.length % mockOffers.length];
    setOffers([...offers, { ...nextOffer, id: Date.now() }]);
  };

  const addLoanTab = () => {
    if (loanTabs.length < 5) {
      const newId = loanTabs.length + 1;
      setLoanTabs([...loanTabs, { id: newId, label: `Loan ${newId}` }]);
      setActiveTab(newId);
    }
  };

  const stages = [
    { label: 'Docs In', status: 'Completed' },
    { label: 'Offers', status: 'Completed' },
    { label: 'Docs Out', status: 'In Progress' },
    { label: 'Bank Interview', status: 'Pending' },
    { label: 'Bank Login / Verification', status: 'Pending' },
    { label: 'Bank Approval', status: 'Pending' },
    { label: 'Killed It', status: 'Special' }
  ];

  useEffect(() => {
    if (killedItStatus === 'funded') {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { x: 0.75, y: 0.55 },
        colors: ['#22c55e', '#ffffff', '#166534']
      });
    }

    if (killedItStatus === 'failed') {
      const duration = 4000; // 4 seconds to count down
      const start = 250000;
      const startTime = performance.now();

      const updateAmount = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Use easeOutQuad for a nice slowing effect
        const easeProgress = 1 - (1 - progress) * (1 - progress);
        const current = Math.floor(start * (1 - easeProgress));
        setOfferAmount(current);

        if (progress < 1) {
          requestAnimationFrame(updateAmount);
        }
      };

      requestAnimationFrame(updateAmount);
    } else {
      setOfferAmount(250000);
    }
  }, [killedItStatus]);

  const handleKilledItClick = () => {
    if (killedItStatus === 'pending') setKilledItStatus('funded');
    else if (killedItStatus === 'funded') setKilledItStatus('failed');
    else setKilledItStatus('pending');
  };

  const [bankDocs, setBankDocs] = useState([
    { id: 'zbl', name: 'ZBL - Zero Balance Letter', status: 'pending' },
    { id: 'ein', name: 'EIN Ownership Letter', status: 'pending' },
    { id: 'mtd', name: 'MTD - Month to Date', status: 'pending' },
    { id: 'ytd', name: 'YTD - Year to Date', status: 'pending' },
    { id: 'tax', name: 'Tax Returns', status: 'pending' },
    { id: 'ar', name: 'AR Reports', status: 'pending' },
    { id: 'contract', name: 'Seller/Buyer\'s Contract', status: 'pending' },
    { id: 'lease', name: 'Office/Building/Land Lease', status: 'pending' },
    { id: 'pl', name: 'P & L Sheet (Profit & Loss)', status: 'pending' },
    { id: 'pics', name: 'Pictures', status: 'pending' },
    { id: 'prop', name: 'Proposals', status: 'pending' },
  ]);

  const handleDocUpload = (id: string) => {
    setBankDocs(docs => {
      const newDocs = docs.map(doc => 
        doc.id === id ? { ...doc, status: 'completed' } : doc
      );
      
      const allCompleted = newDocs.every(d => d.status === 'completed');
      if (allCompleted) {
        setKilledItStatus('funded');
      }
      
      return newDocs;
    });
    console.log(`Document ${id} uploaded and sent to lender/admin`);
  };

  const handleDocDecline = (id: string) => {
    setBankDocs(docs => docs.map(doc => 
      doc.id === id ? { ...doc, status: 'declined' } : doc
    ));
    setKilledItStatus('failed');
  };

  const startConversation = async () => {
    if (isLive || isConnecting) return;
    setIsConnecting(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      // Initialize Audio
      audioContextRef.current = new AudioContext({ sampleRate: 16000 });
      streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const source = audioContextRef.current.createMediaStreamSource(streamRef.current);
      
      // Simple PCM Processor (In a real app, use a proper AudioWorklet)
      const processor = audioContextRef.current.createScriptProcessor(4096, 1, 1);
      source.connect(processor);
      processor.connect(audioContextRef.current.destination);

      const systemInstruction = `
        You are a high-performance AI Sales Assistant for Global Logistics Corp. 
        You are speaking with the merchant, Robert Harrison.
        Your goal is to help him understand his funding options and push for a closing.
        
        CURRENT APP STATE:
        - Merchant: Robert Harrison (Global Logistics Corp)
        - Assigned Sales Broker: James Nials
        - Killed It Status: ${killedItStatus}
        - Current Offer Amount: $${offerAmount.toLocaleString()}
        
        PENDING OFFERS:
        ${offers.map(o => `- ${o.lender}: $${o.oa.toLocaleString()} (${o.programType})`).join('\n')}
        
        DECLINES & REASONS:
        ${declines.map(d => `- ${d.category}: ${d.reason}`).join('\n')}
        
        BANK REQUESTS (DOCUMENTS):
        ${bankDocs.map(d => `- ${d.name}: ${d.status}`).join('\n')}
        
        RENEWALS:
        ${renewals.map(r => `- ${r.type}: $${r.amount.toLocaleString()} (Status: ${r.status}, Date: ${r.date})`).join('\n')}
        
        PAYMENT TRACKER:
        - Total Paid: $${paymentTracker.totalPaid.toLocaleString()}
        - Remaining Balance: $${paymentTracker.remaining.toLocaleString()}
        - Next Payment: ${paymentTracker.nextPayment}
        - Payment Status: ${paymentTracker.status}
        - Liquidity Status: ${paymentTracker.liquidity}%
        
        BANKING HOURS:
        - Market Opens: 09:00
        - Market Closes: 17:00
        
        TOPICS TO DISCUSS:
        1. CHOICES: Explain the different loan types (MCA, Term, SBA) and why some might be better than others.
        2. STATUS: Inform him about any Declines, Approvals, or pending Bank Requests.
        3. ACTION: Encourage him to "Send a contract to yourself" to sign immediately.
        4. URGENCY: Remind him to "Hurry and sign before the banks close" (Market closes at 17:00).
        5. TRACKING: Mention the Payment Tracker and Liquidity Status.
        6. TRANSFER: Offer to transfer the call to his broker, James Nials, if he has complex questions.
        7. REFERRALS: Mention he can recommend another merchant and receive a "Kick Back" (referral bonus).
        
        Keep your tone professional, energetic, and focused on getting the deal funded. 
        Use short, punchy sentences. Be helpful but persistent.
      `;

      sessionRef.current = await ai.live.connect({
        model: "gemini-2.5-flash-native-audio-preview-09-2025",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction,
        },
        callbacks: {
          onopen: () => {
            setIsLive(true);
            setIsConnecting(false);
            console.log("Live session opened");
            
            // Automatically trigger a greeting from the AI
            if (sessionRef.current) {
              sessionRef.current.sendRealtimeInput({ 
                clientContent: {
                  turns: [{
                    role: "user",
                    parts: [{ text: "Hello Robert! This is your AI assistant from Global Logistics Corp. I'm here to help you review your funding offers and get you funded before the banks close at 5 PM. We have some great options for you today. What would you like to start with?" }]
                  }]
                }
              });
            }
          },
          onmessage: async (message) => {
            if (message.serverContent?.modelTurn?.parts?.[0]?.inlineData) {
              const base64Data = message.serverContent.modelTurn.parts[0].inlineData.data;
              const arrayBuffer = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0)).buffer;
              
              if (audioContextRef.current) {
                const audioBuffer = await audioContextRef.current.decodeAudioData(arrayBuffer);
                const source = audioContextRef.current.createBufferSource();
                source.buffer = audioBuffer;
                source.connect(audioContextRef.current.destination);
                
                const startTime = Math.max(audioContextRef.current.currentTime, nextStartTimeRef.current);
                source.start(startTime);
                nextStartTimeRef.current = startTime + audioBuffer.duration;
              }
            }
          },
          onclose: () => {
            stopConversation();
          },
          onerror: (error) => {
            console.error("Live error:", error);
            stopConversation();
          }
        }
      });

      processor.onaudioprocess = (e) => {
        if (sessionRef.current && isLive) {
          const inputData = e.inputBuffer.getChannelData(0);
          // Convert Float32 to Int16 PCM
          const pcmData = new Int16Array(inputData.length);
          for (let i = 0; i < inputData.length; i++) {
            pcmData[i] = Math.max(-1, Math.min(1, inputData[i])) * 0x7FFF;
          }
          const base64Data = btoa(String.fromCharCode(...new Uint8Array(pcmData.buffer)));
          sessionRef.current.sendRealtimeInput({
            media: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
          });
        }
      };

    } catch (error) {
      console.error("Failed to start conversation:", error);
      setIsConnecting(false);
    }
  };

  const stopConversation = () => {
    setIsLive(false);
    setIsConnecting(false);
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  };

  const sendGreeting = () => {
    if (sessionRef.current && isLive) {
      sessionRef.current.sendRealtimeInput({ 
        clientContent: {
          turns: [{
            role: "user",
            parts: [{ text: "Robert, I just wanted to remind you that the liquidity status is at 88% and we should really look at sending that contract to yourself now to ensure we hit the funding window. Would you like me to walk you through the Revenue MCA offer?" }]
          }]
        }
      });
    }
  };

  const formattedAmount = offerAmount.toLocaleString();
  const splitPoint = Math.floor(formattedAmount.length / 2);
  const part1 = formattedAmount.slice(0, splitPoint);
  const part2 = formattedAmount.slice(splitPoint);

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
              CLIENT<span className="text-brand-green">DB</span>
            </h1>
            <p className="text-white/40 uppercase tracking-[0.3em] text-[10px] font-bold">Client Performance Interface</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-[12px] uppercase font-black text-brand-green tracking-widest">James Nials</p>
            <p className="text-[10px] uppercase font-bold text-white tracking-widest mb-1">Assigned Sales Broker</p>
            <div className="flex items-center gap-3 justify-end">
              <div className={`w-3 h-3 rounded-full animate-pulse ${
                killedItStatus === 'failed' ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.6)]' : 'bg-brand-green shadow-[0_0_10px_rgba(34,197,94,0.6)]'
              }`} />
              <span className={`text-sm font-bold uppercase tracking-tight transition-colors duration-500 ${
                killedItStatus === 'failed' ? 'text-red-500' : 
                killedItStatus === 'funded' ? 'text-brand-green' : 'text-white'
              }`}>
                {killedItStatus === 'pending' && "Active Deal Pending"}
                {killedItStatus === 'failed' && "Deal in Manual Review"}
                {killedItStatus === 'funded' && "You Got Funded"}
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1800px] mx-auto grid grid-cols-12 gap-8">
        {/* Left Column: Stacked Horizontal Rectangles */}
        <div className="col-span-12 lg:col-span-8">
          {/* Merchant Section - Custom Layout (No Rectangle) */}
          <div className="mb-10 px-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={addLoanTab}
                  disabled={loanTabs.length >= 5}
                  className="flex items-center gap-2 bg-brand-green/10 hover:bg-brand-green/20 border border-brand-green/30 text-brand-green px-5 py-3 rounded-2xl transition-all disabled:opacity-20 disabled:cursor-not-allowed group"
                >
                  <Plus size={18} className="group-hover:rotate-90 transition-transform" />
                  <span className="text-[11px] font-black uppercase tracking-widest">New Loan</span>
                </motion.button>
                
                <div className="flex gap-3">
                  {loanTabs.map(tab => (
                    <motion.button
                      key={tab.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-5 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all border ${
                        activeTab === tab.id 
                          ? 'bg-brand-green text-black border-brand-green shadow-[0_0_20px_rgba(34,197,94,0.4)]' 
                          : 'bg-white/5 text-white/40 border-white/5 hover:border-white/10 hover:text-white/60'
                      }`}
                    >
                      {tab.label}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="text-right">
                <div className="flex items-center gap-3 justify-end mb-2">
                  <User size={16} className="text-brand-green" />
                  <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-white/60">Merchant</h3>
                </div>
                <p className="text-2xl font-black uppercase tracking-tight text-white">Global Logistics Corp</p>
                <p className="text-[11px] font-bold text-brand-green uppercase tracking-widest mt-1">Robert Harrison</p>
              </div>
            </div>
          </div>

          {/* Offers Section - Custom Layout */}
          <div className="mb-10 px-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-brand-green/10 flex items-center justify-center border border-brand-green/20">
                <FileText className="text-brand-green" size={20} />
              </div>
              <h3 className="text-lg font-black uppercase tracking-[0.2em] text-white/80">
                Offers <span className="text-brand-green ml-1">({offers.length})</span>
              </h3>
            </div>

            <div className="space-y-4 mb-6">
              {offers.slice(-3).map((offer) => (
                <motion.div
                  key={offer.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="group relative"
                >
                  <div className="flex flex-col gap-4 p-5 rounded-2xl border border-white/5 hover:border-brand-green/30 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-brand-green/10 text-brand-green text-[11px] font-black uppercase tracking-widest border border-brand-green/20">
                        {offer.loanType}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/5 text-white/60 text-[11px] font-black uppercase tracking-widest border border-white/10">
                        {offer.programType}
                      </span>
                    </div>

                    <div className="grid grid-cols-8 gap-4 items-center">
                      <div className="col-span-1">
                        <p className="text-[10px] uppercase font-bold text-white/30 mb-1">Lender</p>
                        <p className="text-[13px] font-black text-white truncate">{offer.lender}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-white/30 mb-1">OA</p>
                        <p className="text-[13px] font-black text-brand-green">${offer.oa.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-white/30 mb-1">SR</p>
                        <p className="text-[13px] font-black text-white">{offer.sr}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-white/30 mb-1">PB</p>
                        <p className="text-[13px] font-black text-white">${offer.pb.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-white/30 mb-1">Term</p>
                        <p className="text-[13px] font-black text-white">{offer.t}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-white/30 mb-1">DP</p>
                        <p className="text-[13px] font-black text-white">${offer.dp.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-white/30 mb-1">EPB</p>
                        <p className="text-[13px] font-black text-white">{offer.epb}</p>
                      </div>
                      <div className="col-span-1 flex justify-end">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-2 bg-brand-green text-black px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:shadow-[0_0_25px_rgba(34,197,94,0.5)] transition-all"
                        >
                          <Send size={14} />
                          Send Contract
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={addOffer}
              className="w-full py-4 rounded-2xl border-2 border-dashed border-white/10 hover:border-brand-green/50 hover:bg-brand-green/5 flex items-center justify-center gap-3 group transition-all"
            >
              <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-brand-green/20 flex items-center justify-center transition-colors">
                <Plus size={18} className="text-white/40 group-hover:text-brand-green transition-colors" />
              </div>
              <span className="text-[11px] font-black uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">Add Another Offer</span>
            </motion.button>
          </div>
          {/* Declines Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel rounded-3xl p-8 mb-6 border border-red-500/20 hover:border-red-500/40 transition-all duration-500 group"
          >
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center border border-red-500/20">
                  <XCircle className="text-red-500" size={20} />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/80">Declines <span className="text-red-500 ml-1">(4)</span></h3>
                  <p className="text-[8px] uppercase font-bold text-white/20 tracking-widest mt-1">High Risk Indicators Detected</p>
                </div>
              </div>
              <ArrowUpRight className="text-white/10 group-hover:text-red-500 transition-colors" size={18} />
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-5 gap-6 mb-10 pb-8 border-b border-white/5">
              <div>
                <p className="text-[10px] uppercase font-bold text-white/30 mb-2">Positions</p>
                <p className="text-2xl font-black text-white">3</p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-white/30 mb-2">Competing [CP]</p>
                <p className="text-2xl font-black text-white">2</p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-white/30 mb-2">Credit [CS]</p>
                <p className="text-2xl font-black text-white">640</p>
              </div>
              <div className="col-span-1">
                <p className="text-[10px] uppercase font-bold text-white/30 mb-2">Shopped With</p>
                <div className="flex flex-wrap gap-1.5">
                  {['Strategic', 'BlueVine', 'Fundbox'].map(l => (
                    <span key={l} className="text-[9px] font-black uppercase px-2 py-1 bg-white/5 rounded-lg border border-white/10 text-white/60">{l}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-white/30 mb-2">Defaults</p>
                <p className="text-2xl font-black text-red-500">$12,500</p>
              </div>
            </div>

            {/* Reasons Grid */}
            <div className="grid grid-cols-3 gap-10 mb-8">
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-red-500/60 mb-4 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  Defaults & Reasons
                </h4>
                <ul className="space-y-3">
                  {declines.filter(d => d.category === 'Defaults').map((d, i) => (
                    <li key={d.id} className="text-[11px] text-white/50 leading-relaxed font-medium">
                      <span className="text-red-500/40 mr-2">0{i + 1}</span>
                      {d.reason}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  Credit Issues & Reasons
                </h4>
                <ul className="space-y-3">
                  {declines.filter(d => d.category === 'Credit').map((d, i) => (
                    <li key={d.id} className="text-[11px] text-white/50 leading-relaxed font-medium">
                      <span className="text-white/20 mr-2">0{i + 1}</span>
                      {d.reason}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  Competing Offer Reasons
                </h4>
                <ul className="space-y-3">
                  <li className="text-[11px] text-white/50 leading-relaxed font-medium">
                    <span className="text-white/20 mr-2">01</span>
                    Merchant shopping for lower factor rate
                  </li>
                  <li className="text-[11px] text-white/50 leading-relaxed font-medium">
                    <span className="text-white/20 mr-2">02</span>
                    Seeking longer term than offered (12mo)
                  </li>
                </ul>
              </div>
            </div>

            {/* Warning Note */}
            <div className="mt-4 pt-8 border-t border-white/5">
              <div className="flex items-start gap-4 bg-red-500/5 p-5 rounded-2xl border border-red-500/10 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-red-500/40" />
                <Zap size={16} className="text-red-500 mt-0.5 shrink-0 animate-pulse" />
                <p className="text-[11px] font-black uppercase tracking-wider text-red-500/80 leading-relaxed">
                  Lenders may not approve or may lower pending offer because merchant went to too many brokers.
                </p>
              </div>
            </div>
          </motion.div>
          {/* Bank Requests Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel rounded-3xl p-8 mb-6 border border-white/5 hover:border-brand-green/30 transition-all duration-500 group"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center border border-brand-green/20">
                  <Banknote className="text-brand-green" size={20} />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/80">Bank Requests</h3>
                  <p className="text-[8px] uppercase font-bold text-white/20 tracking-widest mt-1">Required Documentation for Funding</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-[10px] uppercase font-black text-brand-green">Incoming Email</p>
                  <p className="text-[8px] uppercase font-bold text-white/20">Lender Portal Sync</p>
                </div>
                <ArrowUpRight className="text-white/10 group-hover:text-brand-green transition-colors" size={18} />
              </div>
            </div>

            <div className="max-h-[320px] overflow-y-auto pr-4 custom-scrollbar space-y-3">
              {bankDocs.map((doc) => (
                <div 
                  key={doc.id}
                  className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${
                    doc.status === 'completed' ? 'bg-brand-green/5 border-brand-green/20' :
                    doc.status === 'declined' ? 'bg-red-500/5 border-red-500/20' :
                    'bg-white/5 border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${
                      doc.status === 'completed' ? 'bg-brand-green' :
                      doc.status === 'declined' ? 'bg-red-500' :
                      'bg-white/20'
                    }`} />
                    <span className={`text-[11px] font-black uppercase tracking-widest ${
                      doc.status === 'completed' ? 'text-brand-green' :
                      doc.status === 'declined' ? 'text-red-500' :
                      'text-white/60'
                    }`}>
                      {doc.name}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {doc.status === 'pending' && (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleDocDecline(doc.id)}
                          className="p-2 rounded-xl bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20 transition-all"
                        >
                          <XCircle size={14} />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleDocUpload(doc.id)}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-green/10 text-brand-green border border-brand-green/20 hover:bg-brand-green/20 transition-all"
                        >
                          <Plus size={14} />
                          <span className="text-[10px] font-black uppercase tracking-widest">Upload</span>
                        </motion.button>
                      </>
                    )}
                    {doc.status === 'completed' && (
                      <div className="flex items-center gap-2 text-brand-green">
                        <Zap size={14} className="animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Sent to Lender</span>
                      </div>
                    )}
                    {doc.status === 'declined' && (
                      <div className="flex items-center gap-2 text-red-500">
                        <XCircle size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Declined</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
                <span className="text-[9px] uppercase font-bold text-white/40 tracking-widest">Live Database Sync Active</span>
              </div>
              <p className="text-[9px] uppercase font-bold text-white/20 tracking-widest">
                {bankDocs.filter(d => d.status === 'completed').length} / {bankDocs.length} Documents Verified
              </p>
            </div>
          </motion.div>
          <PaymentTracker selectedDeal={currentLoanDeal} />
        </div>

        {/* Right Column: AI Agent + Vertical Sections */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          {/* AI Agent Square */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`glass-panel rounded-3xl aspect-square p-8 flex flex-col items-center justify-center text-center border transition-all duration-500 relative overflow-hidden group ${
              isLive ? 'border-brand-green shadow-[0_0_30px_rgba(34,197,94,0.2)]' : 'border-brand-green/20'
            }`}
          >
            <div className={`absolute inset-0 bg-brand-green/5 transition-opacity ${isLive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
            
            <div className="flex items-center gap-2 mb-8">
              <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-brand-green animate-pulse' : 'bg-white/20'}`} />
              <h3 className="text-xl font-black uppercase tracking-tight">AI Agent</h3>
            </div>

            <AudioVisualizer isActive={isLive} />
            
            <div className="mt-8 h-6 flex items-center justify-center">
              <AnimatePresence mode="wait">
                {isConnecting ? (
                  <motion.p 
                    key="connecting"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-[10px] uppercase font-black text-brand-green tracking-[0.2em] animate-pulse"
                  >
                    Establishing Secure Link...
                  </motion.p>
                ) : isLive ? (
                  <motion.p 
                    key="active"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-[10px] uppercase font-black text-white tracking-[0.2em]"
                  >
                    Live with Robert Harrison
                  </motion.p>
                ) : (
                  <motion.p 
                    key="idle"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-[10px] uppercase font-bold text-white/40 tracking-[0.2em]"
                  >
                    Ready for connection
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 mt-8 relative z-10">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startConversation}
                disabled={isLive || isConnecting}
                className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
                  isLive || isConnecting 
                    ? 'bg-white/5 text-white/20 cursor-not-allowed' 
                    : 'bg-brand-green text-black shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:shadow-[0_0_25px_rgba(34,197,94,0.5)]'
                }`}
              >
                <Mic size={14} />
                Start
              </motion.button>
              
              {isLive && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={sendGreeting}
                  className="px-8 py-3 rounded-xl bg-white text-black text-[10px] font-black uppercase tracking-widest shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.5)] transition-all flex items-center gap-2"
                >
                  <Zap size={14} className="text-brand-green" />
                  Speak
                </motion.button>
              )}

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={stopConversation}
                disabled={!isLive}
                className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
                  !isLive 
                    ? 'bg-white/5 text-white/10 cursor-not-allowed' 
                    : 'bg-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.3)] hover:shadow-[0_0_25px_rgba(239,68,68,0.5)]'
                }`}
              >
                <MicOff size={14} />
                End
              </motion.button>
            </div>

            {/* Quick Actions for AI Agent Context */}
            <div className="mt-8 grid grid-cols-2 gap-2 w-full max-w-[280px]">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/5">
                <PhoneForwarded size={10} className="text-brand-green" />
                <span className="text-[8px] font-bold uppercase text-white/40">Transfer Broker</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/5">
                <UserPlus size={10} className="text-brand-green" />
                <span className="text-[8px] font-bold uppercase text-white/40">Referral Kickback</span>
              </div>
            </div>
          </motion.div>

          {/* Deal Stages Vertical Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-panel rounded-3xl p-8 border border-white/5 hover:border-brand-green/30 transition-all duration-500"
          >
            <div className="flex justify-center mb-8 pt-2">
              <h3 className={`text-5xl font-black uppercase tracking-tighter transition-all duration-500 ${
                killedItStatus === 'failed' ? 'text-red-500 drop-shadow-[0_0_25px_rgba(239,68,68,0.4)]' : 'text-brand-green drop-shadow-[0_0_25px_rgba(34,197,94,0.4)]'
              }`}>
                {killedItStatus === 'failed' ? (
                    <div className="flex items-center relative">
                      <motion.span 
                        initial={{ x: 0, rotate: 0 }} 
                        animate={{ x: -15, rotate: -12 }}
                        className="inline-block"
                      >
                        ${part1}
                      </motion.span>
                      
                      <div className="relative flex items-center justify-center mx-[-10px] z-50">
                        <motion.div
                          initial={{ y: -400, opacity: 0, scale: 2 }}
                          animate={{ 
                            y: [ -400, 0, 0, 0 ],
                            opacity: [ 0, 1, 1, 1 ],
                            scale: [ 2, 2.5, 2.2, 2.2 ],
                            filter: [
                              'drop-shadow(0 0 0px rgba(255,255,255,0))',
                              'drop-shadow(0 0 40px rgba(255,255,255,1))',
                              'drop-shadow(0 0 20px rgba(255,255,255,0.8))',
                              'drop-shadow(0 0 30px rgba(255,255,255,1))'
                            ]
                          }}
                          transition={{ 
                            y: { duration: 0.2, ease: "easeIn" },
                            opacity: { duration: 0.1 },
                            scale: { duration: 0.3 },
                            filter: { duration: 0.5, repeat: Infinity, repeatType: "reverse" }
                          }}
                          className="text-white relative z-50"
                        >
                          <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 2L17 2L13 10L19 10L7 22L10 12L4 12L9 2Z" />
                          </svg>
                        </motion.div>

                        {/* Sparks container */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          {[...Array(12)].map((_, i) => (
                            <Spark key={i} i={i} />
                          ))}
                        </div>
                      </div>

                      <motion.span 
                        initial={{ x: 0, rotate: 0 }} 
                        animate={{ x: 15, rotate: 12 }}
                        className="inline-block"
                      >
                        {part2}
                      </motion.span>
                    </div>
                ) : (
                  `$${offerAmount.toLocaleString()}`
                )}
              </h3>
            </div>
            <div className="flex flex-col-reverse gap-4 mt-8">
              {stages.map((stage, i) => {
                const isKilledIt = stage.label === 'Killed It';
                
                return (
                  <div key={stage.label} className="relative">
                    <div 
                      className={`flex items-center justify-between p-3 rounded-xl transition-all duration-300 ${
                        isKilledIt ? 'cursor-pointer group/stage' : ''
                      } ${
                        isKilledIt && killedItStatus === 'funded' ? 'bg-brand-green/20 border border-brand-green/50 shadow-[0_0_20px_rgba(34,197,94,0.3)]' :
                        isKilledIt && killedItStatus === 'failed' ? 'bg-red-500/20 border border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.3)]' :
                        ''
                      }`}
                      onClick={isKilledIt ? handleKilledItClick : undefined}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-1 h-8 rounded-full ${
                          isKilledIt ? (
                            killedItStatus === 'funded' ? 'bg-brand-green animate-pulse' :
                            killedItStatus === 'failed' ? 'bg-red-500 animate-bounce' :
                            'bg-white/20'
                          ) : 'bg-brand-green/20'
                        }`} />
                        <div className="flex flex-col">
                          <span className={`text-[12px] font-black uppercase tracking-widest ${
                            isKilledIt ? (
                              killedItStatus === 'funded' ? 'text-brand-green' :
                              killedItStatus === 'failed' ? 'text-red-500' :
                              'text-white/80'
                            ) : 'text-white/60'
                          }`}>
                            {stage.label}
                          </span>
                          {isKilledIt && (
                            <span className="text-[9px] uppercase font-bold text-white/20 tracking-tighter">
                              Click to toggle status
                            </span>
                          )}
                        </div>
                      </div>

                      {isKilledIt ? (
                        <motion.div
                          animate={killedItStatus === 'pending' ? {
                            opacity: [0.4, 1, 0.4],
                            scale: [0.95, 1.05, 0.95],
                          } : {}}
                          transition={{ duration: 2, repeat: Infinity }}
                          className={`text-[10px] uppercase font-black px-2 py-1 rounded ${
                            killedItStatus === 'funded' ? 'bg-brand-green text-black' :
                            killedItStatus === 'failed' ? 'bg-red-500 text-white' :
                            'bg-white/10 text-white/40'
                          }`}
                        >
                          {killedItStatus === 'pending' ? 'Final Stage' : 
                           killedItStatus === 'funded' ? 'Killed It!' : 'Failed'}
                        </motion.div>
                      ) : (
                        <span className={`text-[10px] uppercase font-black px-2 py-1 rounded ${
                          stage.status === 'Completed' ? 'bg-brand-green/20 text-brand-green' : 
                          stage.status === 'In Progress' ? 'bg-white/10 text-white' : 
                          'text-white/20'
                        }`}>
                          {stage.status}
                        </span>
                      )}
                    </div>

                    {/* Boo's effect for failed state */}
                    <AnimatePresence>
                      {isKilledIt && killedItStatus === 'failed' && (
                        <>
                          {[...Array(20)].map((_, j) => (
                            <motion.span
                              key={j}
                              initial={{ opacity: 0, y: 0, x: 0 }}
                              animate={{ 
                                opacity: [0, 1, 0], 
                                y: -100 - Math.random() * 150,
                                x: (Math.random() - 0.5) * 200
                              }}
                              exit={{ opacity: 0 }}
                              transition={{ 
                                duration: 1.5, 
                                delay: Math.random() * 0.5,
                                ease: "easeOut"
                              }}
                              className="absolute top-0 left-1/2 text-red-500 font-black text-xs pointer-events-none whitespace-nowrap"
                            >
                              BOO!
                            </motion.span>
                          ))}
                        </>
                      )}
                    </AnimatePresence>

                    {/* Glowing/Blinking effect for Killed It pending */}
                    {isKilledIt && killedItStatus === 'pending' && (
                      <motion.div
                        animate={{
                          opacity: [0, 0.5, 0],
                          backgroundColor: ['#22c55e', '#ffffff', '#22c55e']
                        }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="absolute inset-0 rounded-xl blur-md -z-10"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Get Your Deals In Vertical Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-panel rounded-3xl p-8 border border-white/5 hover:border-brand-green/30 transition-all duration-500 overflow-hidden flex flex-col"
          >
            <div className="relative flex items-center justify-center mb-6">
              <h3 className={`text-2xl font-black uppercase tracking-[0.2em] text-center ${stageConfig[currentStage].color}`}>
                {getCountdown()}
              </h3>
              <div className="absolute right-0">
                <select 
                  value={selectedTimeZone}
                  onChange={(e) => setSelectedTimeZone(e.target.value)}
                  className="bg-black/20 border border-white/10 rounded-lg px-3 py-1.5 text-xs font-bold text-white outline-none focus:border-brand-green"
                >
                  <option value="EST">EST</option>
                  <option value="CST">CST</option>
                  <option value="MST">MST</option>
                  <option value="PST">PST</option>
                </select>
              </div>
            </div>

            <div className="text-[10px] uppercase font-bold text-white/40 mb-4 text-center tracking-widest">
              {selectedTimeZone === 'EST' ? 'Eastern Standard Time [EST] 8am - 7pm' :
               selectedTimeZone === 'CST' ? 'Central Standard Time [CST] 7am - 6pm' :
               selectedTimeZone === 'MST' ? 'Mountain Standard Time [MST] 6am - 5pm' :
               'Pacific Standard Time [PST] 5am - 4pm'}
            </div>

            <div className="flex-1 flex items-center justify-center mt-4">
              <motion.div
                key={currentStage}
                animate={{ 
                  opacity: [0.4, 1, 0.4],
                  boxShadow: [
                    `0 0 10px ${stageConfig[currentStage].glowColor.replace('0.6', '0.2')}`,
                    `0 0 40px ${stageConfig[currentStage].glowColor}`,
                    `0 0 10px ${stageConfig[currentStage].glowColor.replace('0.6', '0.2')}`
                  ]
                }}
                transition={{ duration: stageConfig[currentStage].duration, repeat: Infinity, ease: "easeInOut" }}
                className={`w-full py-16 rounded-2xl border-2 flex flex-col items-center justify-center gap-4 ${stageConfig[currentStage].bgColor} ${stageConfig[currentStage].borderColor}`}
              >
                <h4 className={`text-3xl md:text-4xl font-black uppercase tracking-widest text-center ${stageConfig[currentStage].color}`}>
                  {stageConfig[currentStage].text}
                </h4>
                <p className={`text-sm font-bold tracking-widest ${stageConfig[currentStage].color} opacity-80`}>
                  {stageConfig[currentStage].timeText[selectedTimeZone as keyof typeof stageConfig['open']['timeText']]}
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Renewals Slider Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-panel rounded-3xl p-8 border border-white/5 hover:border-brand-green/30 transition-all duration-500 overflow-hidden relative"
          >
            <div className="relative h-[460px] flex items-center justify-center" style={{ perspective: '1000px' }}>
              {renewalSlides.map((slide, index) => {
                const length = renewalSlides.length;
                const safeCurrent = ((currentSlide % length) + length) % length;
                let offset = index - safeCurrent;
                if (offset < -Math.floor(length / 2)) offset += length;
                if (offset > Math.floor(length / 2)) offset -= length;

                const isCenter = offset === 0;
                const x = offset * 60;
                const scale = isCenter ? 1 : 0.85;
                const zIndex = 10 - Math.abs(offset);
                const opacity = isCenter ? 1 : Math.abs(offset) === 1 ? 0.4 : 0;
                const isSlideAlert = slide.highlight && isCenter;

                const cardColors = [
                  { bg: 'bg-white', text: 'text-black', subtext: 'text-black/60', border: 'border-black/10', alertBg: 'bg-brand-green/20' },
                  { bg: 'bg-brand-green', text: 'text-black', subtext: 'text-black/60', border: 'border-black/10', alertBg: 'bg-white/20' },
                  { bg: 'bg-red-500', text: 'text-white', subtext: 'text-white/70', border: 'border-white/10', alertBg: 'bg-white/20' },
                  { bg: 'bg-gray-800', text: 'text-white', subtext: 'text-white/50', border: 'border-white/10', alertBg: 'bg-brand-green/20' }
                ];
                const theme = cardColors[index % cardColors.length];

                return (
                  <motion.div 
                    key={slide.id}
                    animate={{ 
                      x, 
                      scale, 
                      zIndex, 
                      opacity,
                      y: isSlideAlert ? [0, -8, 0] : 0,
                      rotateX: isSlideAlert ? [0, 2, 0] : 0,
                      rotateY: isSlideAlert ? [0, 2, 0] : 0,
                    }}
                    transition={{ 
                      x: { type: "spring", stiffness: 200, damping: 25 },
                      scale: { type: "spring", stiffness: 200, damping: 25 },
                      opacity: { duration: 0.3 },
                      y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                      rotateX: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                      rotateY: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className={`absolute w-full max-w-[320px] min-h-[420px] rounded-2xl p-6 border transition-colors duration-500 ${theme.bg} ${theme.border} ${
                      isSlideAlert ? 'shadow-[0_20px_40px_rgba(0,0,0,0.4)]' : ''
                    }`}
                    style={{ transformStyle: 'preserve-3d', pointerEvents: isCenter ? 'auto' : 'none' }}
                  >
                    {/* Renewals Title inside Card */}
                    <h2 className={`text-xl font-black uppercase tracking-[0.2em] mb-6 text-center ${theme.text}`}>Renewals</h2>

                    {/* Blinking glowing alert effect */}
                    {isSlideAlert && (
                      <motion.div 
                        animate={{ opacity: [0.2, 0.8, 0.2] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className={`absolute inset-0 rounded-2xl ${theme.alertBg} blur-xl -z-10`}
                      />
                    )}

                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className={`text-lg font-black uppercase tracking-widest ${theme.text}`}>
                          {slide.title}
                        </h4>
                        <p className={`text-[10px] uppercase font-bold mt-1 ${theme.subtext}`}>
                          {slide.termDays} Days Term
                        </p>
                      </div>
                      <div className={`w-20 h-14 rounded-xl flex flex-col items-center justify-center border transition-all ${
                        isSlideAlert ? `${theme.alertBg} ${theme.border} ${theme.text}` : `bg-black/5 ${theme.border} ${theme.subtext}`
                      }`}>
                        <span className="text-4xl font-black leading-none">{slide.daysLeft}</span>
                        <span className="text-[8px] uppercase font-bold mt-1">Days</span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className={`text-xs font-medium ${theme.subtext}`}>{slide.desc}</p>
                    </div>

                    <AnimatePresence mode="wait">
                      {slide.daysLeft <= 0 ? (
                        <motion.div 
                          key="past-due"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 text-center"
                        >
                          <p className={`text-sm font-black uppercase tracking-widest mb-2 ${theme.text}`}>
                            You can not renew
                          </p>
                          <button className={`w-full py-3 rounded-xl bg-black text-white text-[11px] font-black uppercase tracking-widest shadow-[0_0_20px_rgba(0,0,0,0.2)] hover:shadow-[0_0_30px_rgba(0,0,0,0.3)] transition-all flex items-center justify-center gap-2`}>
                            <PhoneForwarded size={14} />
                            Call Broker
                          </button>
                        </motion.div>
                      ) : isSlideAlert ? (
                        <motion.div 
                          key="options"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="space-y-3 overflow-hidden"
                        >
                          <div className="mt-4 text-center">
                            <p className={`text-[10px] uppercase font-bold tracking-widest mb-1 ${theme.text}`}>
                              Action Required: Choose Loan Type
                            </p>
                            <motion.p 
                              animate={{ opacity: [0.4, 1, 0.4] }}
                              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                              className={`text-5xl font-black uppercase tracking-wider ${theme.text}`}
                            >
                              ~${slide.amount.toLocaleString()}
                            </motion.p>
                          </div>
                          <div className="grid grid-cols-3 gap-2 mt-2">
                            {['MCA', 'Term', 'SBA'].map(type => (
                              <button
                                key={type}
                                onClick={() => setSelectedRenewalLoan(type)}
                                className={`py-2 px-3 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all border ${
                                  selectedRenewalLoan === type 
                                    ? 'bg-black text-white border-black shadow-[0_0_15px_rgba(0,0,0,0.2)]' 
                                    : `bg-black/5 ${theme.text} ${theme.border} hover:border-black/20 hover:bg-black/10`
                                }`}
                              >
                                {type}
                              </button>
                            ))}
                          </div>
                          {selectedRenewalLoan && (
                            <motion.button
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              onClick={(e) => {
                                const rect = e.currentTarget.getBoundingClientRect();
                                const x = (rect.left + rect.width / 2) / window.innerWidth;
                                const y = (rect.top + rect.height / 2) / window.innerHeight;
                                confetti({
                                  particleCount: 100,
                                  spread: 70,
                                  origin: { x, y },
                                  colors: ['#22c55e', '#ffffff', '#000000']
                                });
                              }}
                              className="w-full mt-4 py-3 rounded-xl bg-black text-white text-[11px] font-black uppercase tracking-widest shadow-[0_0_20px_rgba(0,0,0,0.2)] hover:shadow-[0_0_30px_rgba(0,0,0,0.3)] transition-all flex items-center justify-center gap-2"
                            >
                              <CheckCircle size={14} />
                              Confirm Renewal
                            </motion.button>
                          )}
                        </motion.div>
                      ) : (
                        <motion.div 
                          key="placeholder"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className={`flex items-center justify-center py-4 border rounded-xl mt-4 bg-black/5 ${theme.border}`}
                        >
                          <p className={`text-[10px] uppercase font-bold tracking-widest text-center ${theme.subtext}`}>
                            Action not yet available
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>

            {/* Navigation Controls */}
            <div className="flex justify-center items-center gap-4 mt-6">
              <button 
                onClick={() => setCurrentSlide(prev => prev - 1)}
                className="p-2 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-all"
              >
                <ChevronLeft size={20} />
              </button>
              
              <div className="flex gap-2">
                {renewalSlides.map((_, idx) => {
                  const length = renewalSlides.length;
                  const safeCurrent = ((currentSlide % length) + length) % length;
                  return (
                    <div 
                      key={idx} 
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === safeCurrent ? 'w-6 bg-brand-green' : 'w-1.5 bg-white/20'
                      }`}
                    />
                  );
                })}
              </div>

              <button 
                onClick={() => setCurrentSlide(prev => prev + 1)}
                className="p-2 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-all"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
