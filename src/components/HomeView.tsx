import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Mail, Phone, Calendar, MapPin, Layers, Scissors, DollarSign, Building2, User, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HomeView = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-brand-green selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-xl border-bottom border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-green rounded-lg flex items-center justify-center">
              <Layers className="text-black" size={18} />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase">FDB<span className="text-brand-green">CRM</span>.IO</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <Link to="/login/crm" className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors">fdb<span className="text-brand-green">crm</span></Link>
            <Link to="/login/fdbos" className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors">fdb<span className="text-brand-green">os</span></Link>
            <Link to="/login/clientdb" className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors">client<span className="text-brand-green">db</span></Link>
            <Link to="/login/fdbiso" className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors">fdb<span className="text-brand-green">iso</span></Link>
          </div>

          <Link to="/login/crm" className="bg-brand-green text-black px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header ref={heroRef} className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto text-center px-6">
          <motion.h1 
            style={{ opacity }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-[0.85] mb-12"
          >
            A new era in <br />
            <span className="text-brand-green">banking</span> and <br />
            <span className="italic font-serif normal-case tracking-normal">barbering</span>
          </motion.h1>
        </div>
        
        <motion.div 
          style={{ y }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://picsum.photos/seed/barber-me/1920/1080?grayscale" 
            alt="Me" 
            className="w-full h-full object-cover grayscale brightness-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
        </motion.div>
      </header>

      {/* Historic Section 1 */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -50 }}
            className="aspect-square rounded-3xl overflow-hidden border border-white/10"
          >
            <img 
              src="https://picsum.photos/seed/historic-1/1000/1000?grayscale" 
              alt="Historic Barbering & Lending" 
              className="w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 50 }}
          >
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-8 leading-none">
              The Pioneers of <br />
              <span className="text-brand-green">Community Wealth</span>
            </h2>
            <p className="text-lg text-white/60 leading-relaxed mb-8">
              In the 1800s and early 1900s, the Black barber shop was more than a place for a haircut. It was a sanctuary of commerce and a cornerstone of community finance. These visionary entrepreneurs used the steady revenue from their chairs to become the first lenders in their communities, providing capital where traditional banks refused to go.
            </p>
            <div className="flex items-center gap-4 text-brand-green font-black uppercase tracking-widest text-xs">
              <Scissors size={18} />
              <span>Barbering as a Gateway to Banking</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Historic Section 2 */}
      <section className="py-32 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -50 }}
            className="order-2 lg:order-1"
          >
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-8 leading-none">
              Building <br />
              <span className="text-brand-green">Economic Sovereignty</span>
            </h2>
            <p className="text-lg text-white/60 leading-relaxed mb-8">
              From Alonzo Herndon to the countless unnamed barbers across the US, the transition from cutting hair to managing capital was a strategic move for economic survival. They understood that financial literacy and access to credit were the keys to unlocking generational wealth. Today, we carry that torch forward into the digital age.
            </p>
            <div className="flex items-center gap-4 text-brand-green font-black uppercase tracking-widest text-xs">
              <DollarSign size={18} />
              <span>The Legacy of Private Lending</span>
            </div>
          </motion.div>
          <motion.div 
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 50 }}
            className="aspect-square rounded-3xl overflow-hidden border border-white/10 order-1 lg:order-2"
          >
            <img 
              src="https://picsum.photos/seed/historic-2/1000/1000?grayscale" 
              alt="Historic Wealth Building" 
              className="w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Funding Products Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-4">
              fdb<span className="text-brand-green">crm</span> | <span className="text-brand-green">funding products</span>
            </h2>
            <p className="text-white/40 uppercase tracking-[0.3em] text-[10px] font-bold">Tailored Capital Solutions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Personal', icon: User, img: 'personal-finance' },
              { title: 'Business', icon: Building2, img: 'business-growth' },
              { title: 'Residential', icon: Home, img: 'residential-real-estate' },
              { title: 'Commercial', icon: Building2, img: 'commercial-property' }
            ].map((product) => (
              <motion.div 
                key={product.title}
                whileHover={{ scale: 1.02 }}
                className="relative h-[400px] rounded-3xl overflow-hidden group border border-white/5"
              >
                <img 
                  src={`https://picsum.photos/seed/${product.img}/800/1200?grayscale`} 
                  alt={product.title} 
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 group-hover:opacity-60 transition-opacity duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <product.icon className="text-brand-green mb-4" size={32} />
                  <h3 className="text-2xl font-black uppercase tracking-tighter text-white">{product.title}</h3>
                  <p className="text-xs text-white/40 uppercase tracking-widest mt-2">View Details</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Webinars Section */}
      <section className="py-32 px-6 bg-brand-green text-black">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-12 leading-[0.85]">
            Join my <br />
            webinars
          </h2>
          <button className="bg-black text-white px-12 py-6 rounded-full text-sm font-black uppercase tracking-[0.2em] hover:scale-110 transition-transform flex items-center gap-4 mx-auto">
            Reserve Your Seat
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* Tour Dates Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter leading-none">
              FDB<span className="text-brand-green">CRM</span> <br />
              <span className="text-brand-green">Funding Tour</span>
            </h2>
            <p className="text-white/40 uppercase tracking-[0.3em] text-[10px] font-bold mb-2">2026 Schedule</p>
          </div>

          <div className="space-y-4">
            {[
              { date: 'MAR 15', city: 'Atlanta, GA', venue: 'The Barber\'s Lounge' },
              { date: 'APR 02', city: 'Houston, TX', venue: 'Legacy Financial Hub' },
              { date: 'APR 22', city: 'Chicago, IL', venue: 'Midwest Capital Center' },
              { date: 'MAY 10', city: 'Los Angeles, CA', venue: 'West Coast Wealth Forum' }
            ].map((tour) => (
              <div key={tour.date} className="group flex flex-wrap items-center justify-between p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-brand-green/30 transition-all cursor-pointer">
                <div className="flex items-center gap-12">
                  <span className="text-2xl font-black text-brand-green font-mono">{tour.date}</span>
                  <div>
                    <h3 className="text-xl font-black uppercase tracking-tight text-white">{tour.city}</h3>
                    <p className="text-xs text-white/40 uppercase tracking-widest mt-1">{tour.venue}</p>
                  </div>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-white text-black px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Tickets
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-32 px-6 bg-white/[0.02]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-8">
            Subscribe to my <br />
            <span className="text-brand-green">newsletter</span>
          </h2>
          <p className="text-white/40 uppercase tracking-widest text-xs mb-12">Get exclusive funding alerts and barbering business tips</p>
          
          <form className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-brand-green transition-all"
              />
              <input 
                type="tel" 
                placeholder="PHONE NUMBER" 
                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-brand-green transition-all"
              />
            </div>
            <button className="w-full bg-white text-black py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-brand-green transition-colors">
              Join the List
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-green rounded-lg flex items-center justify-center">
                <Layers className="text-black" size={18} />
              </div>
              <span className="text-xl font-black tracking-tighter uppercase">FDB<span className="text-brand-green">CRM</span>.IO</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-sm">
              Empowering the barbering community through financial literacy and access to capital. Bridging the gap between the chair and the vault.
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-widest text-white mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li><Link to="/login/crm" className="text-xs text-white/40 hover:text-white transition-colors uppercase tracking-widest">fdb<span className="text-brand-green">crm</span></Link></li>
              <li><Link to="/login/fdbos" className="text-xs text-white/40 hover:text-white transition-colors uppercase tracking-widest">fdb<span className="text-brand-green">os</span></Link></li>
              <li><Link to="/login/clientdb" className="text-xs text-white/40 hover:text-white transition-colors uppercase tracking-widest">client<span className="text-brand-green">db</span></Link></li>
              <li><Link to="/login/fdbiso" className="text-xs text-white/40 hover:text-white transition-colors uppercase tracking-widest">fdb<span className="text-brand-green">iso</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-widest text-white mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-xs text-white/40 uppercase tracking-widest">
                <Mail size={14} className="text-brand-green" />
                hello@fdbcrm.io
              </li>
              <li className="flex items-center gap-3 text-xs text-white/40 uppercase tracking-widest">
                <Phone size={14} className="text-brand-green" />
                (800) FDB-FUND
              </li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-wrap justify-between gap-4">
          <p className="text-[8px] text-white/20 uppercase tracking-widest">© 2026 FDB<span className="text-brand-green">CRM</span>.IO. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="text-[8px] text-white/20 uppercase tracking-widest cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
            <span className="text-[8px] text-white/20 uppercase tracking-widest cursor-pointer hover:text-white transition-colors">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
