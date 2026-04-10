/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Home as HomeIcon, 
  LayoutDashboard, 
  MapPin, 
  Store, 
  User, 
  ChevronRight, 
  ArrowRight,
  Shield,
  CheckCircle2,
  Truck,
  Warehouse,
  TrendingUp,
  TrendingDown,
  Minus,
  CloudSun,
  Sprout,
  Wheat,
  CircleDot
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = ({ activePage, setActivePage }: { activePage: string, setActivePage: (page: string) => void }) => (
  <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-xl border-b border-on-surface/5">
    <nav className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
      <div 
        className="text-2xl font-black text-primary tracking-tighter cursor-pointer"
        onClick={() => setActivePage('home')}
      >
        KisanLink
      </div>
      <div className="hidden md:flex gap-8 items-center">
        {['home', 'dashboard', 'track', 'market'].map((page) => (
          <button
            key={page}
            onClick={() => setActivePage(page)}
            className={`font-manrope font-semibold text-sm tracking-tight capitalize transition-all duration-200 pb-1 border-b-2 ${
              activePage === page 
                ? 'text-primary border-primary' 
                : 'text-on-surface-variant border-transparent hover:text-primary'
            }`}
          >
            {page === 'dashboard' ? 'My Crops' : page}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full hover:bg-on-surface/5 transition-colors">
          <User className="w-6 h-6 text-on-surface-variant" />
        </button>
      </div>
    </nav>
  </header>
);

const Footer = () => (
  <footer className="bg-on-surface/5 w-full mt-auto">
    <div className="flex flex-col md:flex-row justify-between items-center px-8 py-12 w-full gap-4 max-w-7xl mx-auto">
      <div className="flex flex-col items-center md:items-start gap-2">
        <div className="text-lg font-bold text-on-surface-variant">KisanLink</div>
        <p className="font-plus-jakarta text-[10px] font-medium uppercase tracking-widest text-on-surface-variant/60">
          © 2024 KisanLink. Built for The Resilient Harvest.
        </p>
      </div>
      <div className="flex gap-8">
        {['Privacy Policy', 'Terms of Service', 'Support'].map((item) => (
          <a 
            key={item} 
            href="#" 
            className="font-plus-jakarta text-[10px] font-medium uppercase tracking-widest text-on-surface-variant/60 hover:text-primary transition-colors"
          >
            {item}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

// --- Pages ---

const HomePage = ({ setActivePage }: { setActivePage: (page: string) => void, key?: string }) => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    exit={{ opacity: 0 }}
    className="pt-20"
  >
    {/* Hero Section */}
    <section className="relative px-6 py-16 md:py-24 overflow-hidden bg-on-surface/[0.02]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 relative z-10">
          <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-plus-jakarta font-bold uppercase tracking-widest text-primary bg-primary/10 rounded-full">
            Revolutionizing Agri-Tech
          </span>
          <h1 className="text-5xl md:text-7xl font-manrope font-extrabold text-on-surface leading-[1.1] tracking-tight mb-8">
            Empowering Farmers with <span className="text-primary italic">Transparency</span>
          </h1>
          <p className="text-lg md:text-xl text-on-surface-variant mb-10 max-w-lg font-medium leading-relaxed">
            Connecting the backbone of India directly to the market. Tracking growth, ensuring fair pricing, and building a resilient harvest.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => setActivePage('dashboard')}
              className="bg-primary px-8 py-4 rounded-xl text-white font-bold text-lg shadow-lg hover:bg-primary-container transition-all active:scale-95"
            >
              Join Now
            </button>
            <button 
              onClick={() => setActivePage('market')}
              className="px-8 py-4 rounded-xl border border-on-surface/10 text-primary font-bold text-lg hover:bg-on-surface/5 transition-colors"
            >
              Explore Market
            </button>
          </div>
        </div>
        <div className="w-full md:w-1/2 relative">
          <div className="relative rounded-2xl overflow-hidden aspect-square shadow-2xl">
            <img 
              alt="Indian farmer" 
              className="w-full h-full object-cover" 
              src="https://picsum.photos/seed/farmer/800/800"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          </div>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border-l-4 border-primary max-w-[240px]"
          >
            <p className="font-plus-jakarta text-[10px] font-bold text-primary uppercase mb-1">Live Market Rate</p>
            <p className="text-2xl font-manrope font-extrabold text-on-surface">₹2,450 <span className="text-sm font-medium text-secondary">/ Quintal</span></p>
            <div className="mt-2 h-1 w-full bg-secondary/20 rounded-full overflow-hidden">
              <div className="h-full bg-secondary w-3/4"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* How It Works */}
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-manrope font-bold text-on-surface mb-4">How it Works</h2>
          <p className="text-on-surface-variant font-medium">A simplified ecosystem designed for the modern harvester. From seed to sale, transparency is our core promise.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4 bg-on-surface/[0.03] rounded-xl p-8 flex flex-col justify-between group hover:bg-on-surface/[0.05] transition-all">
            <div>
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-primary mb-6 shadow-sm">
                <Sprout className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-manrope font-bold mb-4">Farming</h3>
              <p className="text-on-surface-variant mb-6">Real-time soil health monitoring and crop advisory tailored for your region's micro-climate.</p>
            </div>
            <img 
              alt="Farming" 
              className="rounded-lg w-full h-40 object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
              src="https://picsum.photos/seed/soil/600/400"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:col-span-5 bg-white rounded-xl p-8 shadow-md relative overflow-hidden flex flex-col justify-center">
            <div className="relative z-10">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-manrope font-bold mb-4">Tracking</h3>
              <p className="text-on-surface-variant text-lg mb-8">End-to-end supply chain visibility. Watch your harvest move from farm to warehouse to buyer with full audit logs.</p>
              <button 
                onClick={() => setActivePage('track')}
                className="flex items-center gap-2 font-bold text-primary hover:gap-4 transition-all"
              >
                View Live Demo <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
              <CircleDot className="w-48 h-48 -mr-12 -mt-12" />
            </div>
          </div>
          <div className="md:col-span-3 bg-tertiary-container text-white rounded-xl p-8 flex flex-col justify-between border-l-4 border-tertiary">
            <div>
              <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                <Store className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-manrope font-bold mb-4">Selling</h3>
              <p className="opacity-90 mb-6">Direct access to national Mandis and wholesale buyers. Get paid instantly upon delivery confirmation.</p>
            </div>
            <div className="p-4 bg-white/10 rounded-lg backdrop-blur-sm">
              <p className="font-plus-jakarta text-[10px] uppercase font-bold tracking-widest mb-1">Recent Transaction</p>
              <p className="font-bold">Wheat Batch #4492 Sold</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-24 px-6 bg-on-surface/[0.02]">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-manrope font-extrabold text-on-surface mb-8">Ready to secure your next harvest?</h2>
        <p className="text-xl text-on-surface-variant mb-12 max-w-2xl mx-auto">Join the 10,000+ farmers already using KisanLink to transform their livelihood with data-driven agriculture.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <button className="bg-primary px-12 py-5 rounded-full text-white font-bold text-xl shadow-xl hover:scale-105 active:scale-95 transition-all">
            Register as a Farmer
          </button>
          <button className="px-12 py-5 rounded-full bg-on-surface/10 text-on-surface font-bold text-xl hover:bg-on-surface/20 transition-all">
            Become a Partner
          </button>
        </div>
      </div>
    </section>
  </motion.div>
);

const DashboardPage = (_props: { key?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }} 
    animate={{ opacity: 1, y: 0 }} 
    exit={{ opacity: 0 }}
    className="pt-24 px-6 max-w-7xl mx-auto pb-12"
  >
    <header className="mb-10">
      <h1 className="text-3xl font-extrabold text-on-surface tracking-tight mb-2">Farmer Dashboard</h1>
      <p className="text-on-surface-variant font-medium">Welcome back, your harvest is thriving today.</p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
      <div className="md:col-span-4 bg-white rounded-xl p-8 shadow-sm border-l-4 border-primary relative overflow-hidden group hover:shadow-md transition-all">
        <Sprout className="absolute -right-4 -top-4 w-32 h-32 opacity-[0.03] group-hover:scale-110 transition-transform duration-500" />
        <p className="font-plus-jakarta text-[10px] font-bold uppercase tracking-widest text-primary mb-4">Total Harvest</p>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-extrabold tracking-tight">4,500</span>
          <span className="text-lg font-bold text-on-surface-variant">kg</span>
        </div>
      </div>
      <div className="md:col-span-3 bg-white rounded-xl p-8 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
        <LayoutDashboard className="absolute -right-2 -bottom-2 w-24 h-24 opacity-[0.03] group-hover:rotate-12 transition-transform duration-500" />
        <p className="font-plus-jakarta text-[10px] font-bold uppercase tracking-widest text-secondary mb-4">Active Batches</p>
        <div className="text-4xl font-extrabold tracking-tight">2</div>
        <p className="mt-4 text-[10px] font-semibold text-secondary bg-secondary/10 px-3 py-1 rounded-full w-fit">Status: Healthy</p>
      </div>
      <div className="md:col-span-5 bg-primary rounded-xl p-8 shadow-lg text-white relative group overflow-hidden">
        <Store className="absolute right-0 bottom-0 w-48 h-48 opacity-10 group-hover:scale-125 transition-transform duration-700" />
        <p className="font-plus-jakarta text-[10px] font-bold uppercase tracking-widest text-white/80 mb-4">Estimated Earnings</p>
        <div className="text-5xl font-extrabold tracking-tight mb-2">₹85,000</div>
        <p className="text-sm font-medium opacity-80">Projected Market Value</p>
      </div>
    </div>

    <section>
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-on-surface">Recent Crops</h2>
          <p className="text-sm text-on-surface-variant">Live status of your recent consignments</p>
        </div>
        <button className="text-sm font-bold text-primary hover:underline">View All Activity</button>
      </div>
      <div className="space-y-4">
        {[
          { name: 'Sona Masoori Wheat', batch: '#882', weight: '1,200 kg', status: 'In Transit', icon: Truck, color: 'text-secondary', img: 'wheat' },
          { name: 'Premium Russet Potatoes', batch: '#904', weight: '2,300 kg', status: 'At Warehouse', icon: Warehouse, color: 'text-tertiary', img: 'potatoes' },
          { name: 'Aromatic Basmati Rice', batch: '#751', weight: '1,000 kg', status: 'Completed', icon: CheckCircle2, color: 'text-secondary', img: 'rice', completed: true },
        ].map((item, i) => (
          <div key={i} className={`flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-on-surface/[0.02] hover:bg-on-surface/[0.04] rounded-xl transition-colors gap-4 ${item.completed ? 'opacity-75' : ''}`}>
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-on-surface/10">
                <img src={`https://picsum.photos/seed/${item.img}/100/100`} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-on-surface">{item.name}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className="font-plus-jakarta text-[10px] font-medium text-on-surface-variant">Batch {item.batch}</span>
                  <span className="text-on-surface-variant/20">•</span>
                  <span className="font-plus-jakarta text-[10px] font-medium text-on-surface-variant">{item.weight}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
                <item.icon className={`w-4 h-4 ${item.color}`} />
                <span className="text-sm font-bold text-on-surface">{item.status}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-on-surface-variant/40 cursor-pointer hover:text-primary transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Govt Alert Sticky */}
    <div className="fixed right-6 bottom-24 hidden lg:block z-40 max-w-xs">
      <div className="bg-white p-6 rounded-xl shadow-2xl border-l-4 border-tertiary relative">
        <div className="absolute -top-4 -right-4 bg-tertiary text-white p-3 rounded-xl shadow-lg">
          <Shield className="w-6 h-6" />
        </div>
        <p className="font-plus-jakarta text-[10px] font-bold tracking-widest text-tertiary mb-2 uppercase">Govt. Alert</p>
        <h4 className="font-bold text-on-surface mb-2 leading-tight">PM-Kisan Samman Nidhi Yojana</h4>
        <p className="text-xs text-on-surface-variant mb-4">Verification complete for Q3 disbursement. Funds expected by Dec 15th.</p>
        <button className="w-full py-2 bg-on-surface/5 text-[10px] font-bold text-tertiary rounded-lg hover:bg-tertiary hover:text-white transition-all">Details</button>
      </div>
    </div>
  </motion.div>
);

const TrackPage = (_props: { key?: string }) => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    exit={{ opacity: 0 }}
    className="pt-24 px-6 max-w-7xl mx-auto pb-12"
  >
    <section className="relative h-[300px] md:h-[400px] w-full rounded-xl overflow-hidden mb-12 shadow-sm bg-on-surface/5">
      <img 
        className="w-full h-full object-cover grayscale-[20%] opacity-80" 
        src="https://picsum.photos/seed/map/1200/600" 
        alt="Map"
        referrerPolicy="no-referrer"
      />
      <div className="absolute bottom-6 left-6 right-6 md:left-12 md:right-auto md:w-[400px]">
        <div className="bg-white/90 backdrop-blur-md p-6 rounded-xl shadow-xl border border-white/20">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="font-plus-jakarta text-[10px] uppercase tracking-widest text-primary font-bold">Batch ID</span>
              <h1 className="text-2xl font-manrope font-extrabold tracking-tight text-on-surface">Basmati Rice #BR-101</h1>
            </div>
            <div className="flex items-center bg-secondary/10 text-secondary px-3 py-1 rounded-full gap-1">
              <CheckCircle2 className="w-4 h-4" />
              <span className="font-plus-jakarta text-[10px] font-bold uppercase tracking-wider">Verified</span>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <p className="font-plus-jakarta text-[10px] uppercase text-on-surface-variant">Current Location</p>
              <p className="font-semibold text-sm">Ambala Logistics Hub</p>
            </div>
            <div className="flex-1">
              <p className="font-plus-jakarta text-[10px] uppercase text-on-surface-variant">ETA Delivery</p>
              <p className="font-semibold text-sm">Oct 15, 2024</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2 space-y-8">
        <h2 className="text-xl font-manrope font-bold text-on-surface flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-primary" />
          Lifecycle Journey
        </h2>
        <div className="relative space-y-0">
          <div className="absolute left-6 top-8 bottom-8 w-[2px] bg-gradient-to-b from-secondary to-on-surface/10"></div>
          
          <div className="relative pl-16 pb-12">
            <div className="absolute left-[14px] top-1 w-6 h-6 rounded-full bg-secondary flex items-center justify-center ring-8 ring-secondary/20">
              <Truck className="w-3 h-3 text-white" />
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-secondary relative group transition-transform hover:-translate-y-1">
              <div className="flex justify-between items-start">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded bg-secondary/10 text-secondary text-[10px] font-bold uppercase mb-2">In Transit</span>
                  <h3 className="text-lg font-bold">En Route to Distribution</h3>
                  <p className="text-on-surface-variant text-sm mt-1">Vehicle HR-38-AF-2910 currently passing Karnal Bypass. Temperature monitored at 22°C.</p>
                </div>
                <div className="text-right">
                  <p className="font-plus-jakarta text-[10px] font-bold text-primary">NOW</p>
                  <p className="text-[10px] text-on-surface-variant">Live Tracker</p>
                </div>
              </div>
            </div>
          </div>

          {[
            { title: 'Warehouse Processing', desc: 'Quality inspection passed at Ludhiana Central Silo. Moisture content certified at 12.5%.', date: 'Oct 12', time: '09:45 AM' },
            { title: 'Harvest Completed', desc: 'Harvested from Khet #42 (Farmer: Singh, G.). Traditional organic methods verified.', date: 'Oct 10', time: '06:00 AM' },
          ].map((step, i) => (
            <div key={i} className="relative pl-16 pb-12 last:pb-0">
              <div className="absolute left-4 top-1 w-6 h-6 rounded-full bg-on-surface/5 border-2 border-secondary flex items-center justify-center">
                <CheckCircle2 className="w-3 h-3 text-secondary" />
              </div>
              <div className="bg-on-surface/[0.02] p-6 rounded-xl hover:bg-on-surface/[0.04] transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold opacity-80">{step.title}</h3>
                    <p className="text-on-surface-variant text-sm mt-1">{step.desc}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-plus-jakarta text-[10px] font-semibold">{step.date}</p>
                    <p className="text-[10px] text-on-surface-variant uppercase">{step.time}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-on-surface/[0.03] p-6 rounded-xl border-l-4 border-tertiary relative overflow-visible">
          <Shield className="absolute -top-4 -right-4 w-12 h-12 text-tertiary rotate-12" />
          <h4 className="font-manrope font-bold text-lg mb-2">Govt. Certified</h4>
          <p className="text-sm text-on-surface-variant leading-relaxed">This batch qualifies for the <span className="font-bold text-primary">National Export Subsidy</span>. All blockchain fingerprints match the central registry.</p>
          <button className="mt-4 text-[10px] font-bold uppercase tracking-widest text-primary flex items-center gap-1 hover:gap-2 transition-all">
            View Certificate <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-on-surface/5">
          <h4 className="font-plus-jakarta text-[10px] uppercase tracking-widest font-bold text-on-surface-variant mb-4">Batch Specifications</h4>
          <div className="space-y-4">
            {[
              { label: 'Total Weight', val: '2,500 KG' },
              { label: 'Grain Length', val: '8.2 mm' },
              { label: 'Origin', val: 'Amritsar, PB' },
              { label: 'Purity', val: '99.8%', color: 'text-secondary' },
            ].map((spec, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-on-surface/5 last:border-0">
                <span className="text-sm text-on-surface-variant">{spec.label}</span>
                <span className={`font-bold ${spec.color || ''}`}>{spec.val}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-primary p-6 rounded-xl text-white shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-bold">E-Invoices & KYC</span>
          </div>
          <div className="flex -space-x-3 mb-4">
            <div className="w-10 h-10 rounded-full border-2 border-primary bg-white flex items-center justify-center text-primary">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-primary bg-white flex items-center justify-center text-primary">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-primary bg-white/20 backdrop-blur flex items-center justify-center text-white text-[10px] font-bold">
              +3
            </div>
          </div>
          <button className="w-full py-3 bg-white text-primary font-bold rounded-xl active:scale-95 transition-transform">Download All Assets</button>
        </div>
      </div>
    </div>
  </motion.div>
);

const MarketPage = (_props: { key?: string }) => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    exit={{ opacity: 0 }}
    className="pt-24 px-6 max-w-7xl mx-auto pb-12"
  >
    <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div className="max-w-2xl">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-block w-3 h-3 rounded-full bg-secondary animate-pulse"></span>
          <span className="font-plus-jakarta text-[10px] font-bold uppercase tracking-widest text-primary">Live Market Pulse</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-manrope font-extrabold text-on-surface tracking-tight mb-4">The Resilient Harvest</h1>
        <p className="text-on-surface-variant text-lg leading-relaxed">Direct Mandi insights and Government MSP tracking. Sell your yield at the peak of the market cycle.</p>
      </div>
      <div className="bg-white/80 backdrop-blur-md p-6 rounded-xl border border-on-surface/5 shadow-xl min-w-[240px]">
        <p className="font-plus-jakarta text-[10px] font-semibold text-on-surface-variant uppercase mb-1">Local Mandi Index</p>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-black text-on-surface">₹ 2,450.00</span>
          <span className="text-secondary font-bold text-sm">+2.4%</span>
        </div>
        <p className="text-[10px] text-on-surface-variant/60 mt-2 italic">Updated 4 mins ago</p>
      </div>
    </header>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <section className="lg:col-span-2">
        <div className="bg-white rounded-xl overflow-hidden shadow-sm">
          <div className="p-6 bg-on-surface/[0.02] flex justify-between items-center">
            <h2 className="text-xl font-bold text-primary tracking-tight">Current Crop Pricing</h2>
            <span className="font-plus-jakarta text-[10px] bg-primary/10 text-primary px-2 py-1 rounded-full font-bold uppercase">Region: Punjab North</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-on-surface/[0.01] font-plus-jakarta text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                  <th className="px-6 py-4">Crop Type</th>
                  <th className="px-6 py-4">Mandi Price</th>
                  <th className="px-6 py-4">Govt. MSP</th>
                  <th className="px-6 py-4 text-center">Trend</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-on-surface/5">
                {[
                  { name: 'Wheat', price: '2,125', msp: '2,015', trend: TrendingUp, trendColor: 'text-secondary', icon: Wheat },
                  { name: 'Rice (Paddy)', price: '2,040', msp: '1,940', trend: TrendingDown, trendColor: 'text-tertiary', icon: Sprout },
                  { name: 'Sugarcane', price: '350', msp: '305', trend: TrendingUp, trendColor: 'text-secondary', icon: Sprout },
                  { name: 'Maize', price: '1,870', msp: '1,870', trend: Minus, trendColor: 'text-on-surface-variant/40', icon: Sprout },
                  { name: 'Cotton', price: '6,025', msp: '5,726', trend: TrendingUp, trendColor: 'text-secondary', icon: Sprout },
                ].map((crop, i) => (
                  <tr key={i} className="group hover:bg-on-surface/[0.01] transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                          <crop.icon className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-on-surface">{crop.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="font-manrope font-bold text-lg text-on-surface">₹ {crop.price}</span>
                      <span className="text-[10px] text-on-surface-variant block">per Quintal</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="font-manrope font-medium text-on-surface-variant">₹ {crop.msp}</span>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <crop.trend className={`w-5 h-5 mx-auto ${crop.trendColor}`} />
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button className="bg-primary text-white px-5 py-2 rounded-xl text-sm font-bold shadow-md hover:bg-primary-container transition-all active:scale-95">Sell Now</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <aside className="space-y-6">
        <div className="relative bg-on-surface/[0.03] p-6 rounded-xl border-l-4 border-tertiary overflow-hidden">
          <h3 className="font-manrope font-bold text-lg text-on-surface mb-2">PM-Kisan Scheme Update</h3>
          <p className="text-sm text-on-surface-variant mb-4">Registration for the 15th installment is now open for small-scale farmers in Punjab.</p>
          <a className="inline-flex items-center text-tertiary font-bold text-[10px] uppercase tracking-widest gap-1 hover:gap-2 transition-all" href="#">
            Check Eligibility <ArrowRight className="w-3 h-3" />
          </a>
        </div>

        <div className="bg-on-surface/[0.05] rounded-xl p-6 relative overflow-hidden">
          <h3 className="font-plus-jakarta text-[10px] font-bold text-primary uppercase tracking-widest mb-4">Mandi Weather Impact</h3>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm">
              <CloudSun className="w-10 h-10" />
            </div>
            <div>
              <span className="text-2xl font-bold text-on-surface">32°C</span>
              <p className="text-[10px] text-on-surface-variant font-medium">Perfect for harvest drying. Market volume expected to rise.</p>
            </div>
          </div>
          <div className="bg-white/50 rounded-lg p-3">
            <p className="text-[10px] uppercase font-black text-on-surface-variant/40 mb-1">Stock Recommendation</p>
            <p className="text-xs font-bold text-on-surface">Hold Wheat for 3 more days for projected +1.5% gain.</p>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden shadow-lg h-48 relative group">
          <img 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            src="https://picsum.photos/seed/punjab/400/300" 
            alt="Mandi Locations"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end p-4">
            <div className="text-white">
              <p className="text-[10px] font-bold uppercase tracking-tighter">Nearby Centers</p>
              <p className="font-bold">4 Active Mandis in 15km</p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </motion.div>
);

export default function App() {
  const [activePage, setActivePage] = useState('home');

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {activePage === 'home' && <HomePage key="home" setActivePage={setActivePage} />}
          {activePage === 'dashboard' && <DashboardPage key="dashboard" />}
          {activePage === 'track' && <TrackPage key="track" />}
          {activePage === 'market' && <MarketPage key="market" />}
        </AnimatePresence>
      </main>

      <Footer />

      {/* Mobile Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl px-6 py-4 flex justify-around items-center border-t border-on-surface/5 z-50">
        {[
          { id: 'home', icon: HomeIcon, label: 'Home' },
          { id: 'dashboard', icon: LayoutDashboard, label: 'Crops' },
          { id: 'track', icon: MapPin, label: 'Track' },
          { id: 'market', icon: Store, label: 'Market' },
        ].map((item) => (
          <button 
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`flex flex-col items-center gap-1 transition-all ${
              activePage === item.id ? 'text-primary' : 'text-on-surface-variant opacity-60'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
