import React, { useState } from 'react';
import { LogoSettings } from '../types';
import LogoRenderer from './LogoRenderer';
import { 
  Laptop, 
  CreditCard, 
  Package, 
  Smartphone, 
  ArrowRight,
  User,
  Mail,
  Phone,
  Layers,
  Sparkles
} from 'lucide-react';

interface MockupShowcaseProps {
  settings: LogoSettings;
}

type MockupType = 'website' | 'card' | 'package' | 'smartphone';

export default function MockupShowcase({ settings }: MockupShowcaseProps) {
  const [activeMockup, setActiveMockup] = useState<MockupType>('website');
  const [cardFlipped, setCardFlipped] = useState(false);

  const mockups: { id: MockupType; label: string; icon: React.ReactNode }[] = [
    { id: 'website', label: 'Website Landing Header', icon: <Laptop className="w-4 h-4" /> },
    { id: 'card', label: 'Corporate Business Card', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'package', label: 'Fulfillment Box Print', icon: <Package className="w-4 h-4" /> },
    { id: 'smartphone', label: 'Smart App Splash', icon: <Smartphone className="w-4 h-4" /> },
  ];

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-6 flex flex-col h-full overflow-hidden shadow-xl">
      {/* Selector Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-850 pb-5">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold tracking-wide text-slate-100 uppercase flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            Vibe Check & Mockups
          </h3>
          <p className="text-xs text-slate-400">
            Preview the custom letter-logo on actual online interfaces and high-quality merch mockups.
          </p>
        </div>

        {/* Tab row */}
        <div className="flex flex-wrap gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-850">
          {mockups.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setActiveMockup(m.id);
                if (m.id !== 'card') setCardFlipped(false);
              }}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-150 cursor-pointer
                ${activeMockup === m.id
                  ? 'bg-slate-800 text-indigo-400 shadow'
                  : 'text-slate-400 hover:text-slate-200'}`}
            >
              {m.icon}
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Active Mockup Screen */}
      <div className="flex-1 min-h-[300px] flex items-center justify-center bg-slate-950/60 rounded-xl overflow-hidden relative border border-slate-850 p-4 transition-all duration-350">
        
        {/* WEBPAGE HEADER PREVIEW */}
        {activeMockup === 'website' && (
          <div className="w-full max-w-4xl bg-slate-100 rounded-xl shadow-2xl border border-slate-300 overflow-hidden flex flex-col font-sans animate-fade-in text-slate-900">
            {/* Browser top-bar */}
            <div className="bg-slate-200 px-4 py-2 flex items-center gap-1.5 border-b border-slate-250 select-none">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
              <div className="bg-white rounded-md text-[9px] text-slate-400 px-16 py-1 select-all h-4.5 flex items-center gap-1 ml-6 shadow-sm border border-slate-250">
                <span className="text-slate-300">https://</span>edisonamp.com/
              </div>
            </div>

            {/* Simulated Live Web navigation header */}
            <header className="px-6 py-3.5 border-b border-slate-200 flex items-center justify-between transition-colors shadow-sm" style={{ backgroundColor: '#fff' }}>
              {/* Scaled-down custom logo */}
              <div className="h-10 w-44 scale-[0.7] -translate-x-6 origin-left overflow-hidden">
                <LogoRenderer 
                  settings={{
                    ...settings,
                    fontSize: 48,
                    taglineFontSize: 8,
                    taglineGap: 4,
                    showTagline: false, // compact view for header
                    backgroundColor: 'transparent',
                    primaryColor: '#0F172A', // force dark charcoal for light nav
                    ampColor: '#EE4600', // high prominence orange accent
                    oColor: '#0F172A',
                    bulbStrokeColor: '#0F172A',
                  }}
                />
              </div>

              {/* Navigation links */}
              <nav className="hidden lg:flex items-center gap-5 text-[11px] font-semibold text-slate-700 tracking-wide select-none">
                <span className="text-indigo-600 font-extrabold pb-0.5 border-b-2 border-indigo-600">HVLS Fans</span>
                <span className="hover:text-indigo-600 cursor-pointer">LED Batten Lights</span>
                <span className="hover:text-indigo-600 cursor-pointer">Factory Electricals</span>
                <span className="hover:text-indigo-600 cursor-pointer">Technical Support</span>
              </nav>

              {/* Call to action button */}
              <button className="bg-slate-950 text-white rounded-lg px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider shadow hover:bg-slate-850 select-none text-center">
                Inquire Quote
              </button>
            </header>

            {/* Landing hero mock element */}
            <main className="p-8 pb-12 flex flex-col md:flex-row items-center justify-between gap-6 bg-slate-50">
              <div className="space-y-4 max-w-md">
                <div className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 rounded-full px-2.5 py-0.5 text-[9px] uppercase font-bold tracking-widest border border-indigo-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                  Eco-Shield HVLS Fans
                </div>
                <h4 className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-900 leading-tight">
                  High-Volume Low-Speed Heavy Industrial Cooling
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed font-normal">
                  Engaging air logistics for factories, warehouses, and aviation hangers. Certified HT & LT structural electrical designs paired with smart IoT filaments.
                </p>
                <div className="flex gap-2">
                  <button className="bg-indigo-600 text-white font-bold text-[10px] py-2 px-4 rounded-lg tracking-wider uppercase shadow">
                    Configure Fans
                  </button>
                  <button className="border border-slate-300 font-bold text-[10px] py-2 px-4 rounded-lg tracking-wider uppercase text-slate-600 hover:bg-slate-100">
                    Electrical Works
                  </button>
                </div>
              </div>

              {/* Graphical Box representing layout */}
              <div className="w-64 h-44 rounded-xl shadow-md border border-slate-200 overflow-hidden relative bg-slate-950 flex flex-col items-center justify-center text-center p-4">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                <span className="text-[9px] font-mono uppercase tracking-widest text-slate-500 mb-2">Powering brand</span>
                <div className="h-12 w-full scale-[0.8] origin-center shrink-0">
                  <LogoRenderer settings={settings} />
                </div>
              </div>
            </main>
          </div>
        )}

        {/* CORPORATE BUSINESS CARD */}
        {activeMockup === 'card' && (
          <div className="w-full max-w-md animate-fade-in flex flex-col items-center">
            {/* Card Holder with premium deep shadows */}
            <button 
              onClick={() => setCardFlipped(!cardFlipped)}
              className="w-80 h-48 rounded-xl shadow-2xl relative transition-all duration-700 ease-out preserve-3d cursor-pointer focus:outline-none"
              style={{
                transform: cardFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* CARD FRONT SIDE */}
              <div className="absolute inset-0 backface-hidden w-full h-full rounded-xl p-6 flex flex-col justify-between overflow-hidden shadow"
                style={{ 
                  backgroundColor: settings.backgroundColor,
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                {/* Background watermarks */}
                <div className="absolute top-0 right-0 w-44 h-44 bg-white/3 rounded-full blur-2xl pointer-events-none" />
                
                {/* Micro logo placeholder */}
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block opacity-40">
                  EDISON AMP BRANDED SYSTEM
                </span>

                {/* Concentrated Centered Logo */}
                <div className="h-16 w-full scale-[0.65] origin-center -my-3">
                  <LogoRenderer settings={settings} />
                </div>

                {/* Card Sign off */}
                <div className="flex justify-between items-end border-t border-white/5 pt-3">
                  <span className="text-[9px] font-mono text-white/50 tracking-wide uppercase">
                    LED & INDUSTRIAL FANS
                  </span>
                  <span className="text-[8px] font-semibold text-indigo-400 uppercase tracking-widest animate-bounce flex items-center gap-1">
                    Click to flip
                    <ArrowRight className="w-2.5 h-2.5" />
                  </span>
                </div>
              </div>

              {/* CARD BACK SIDE (Contacts) */}
              <div className="absolute inset-0 backface-hidden w-full h-full rounded-xl p-6 bg-slate-900 border border-slate-800 text-slate-100 flex flex-col justify-between shadow"
                style={{ transform: 'rotateY(180deg)' }}
              >
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div className="space-y-0.5 text-left">
                    <span className="font-bold text-sm text-white block font-sans">Edison Amp Corp.</span>
                    <span className="text-[9px] text-emerald-400 uppercase font-mono tracking-widest block">Core Management</span>
                  </div>
                  {/* Miniature Logo symbol (The Custom O with Bulb) */}
                  <div className="w-7 h-7 flex-shrink-0">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      <circle cx="50" cy="50" r="42" fill="none" stroke={settings.oColor} strokeWidth={settings.oStrokeWidth} />
                      <path d="M34,44 C34,35.16 41.16,28 50,28 C58.84,28 66,35.16 66,44 C66,49.8 62.8,54.5 59.5,57.8 C58,59.3 57.2,61.6 57.2,63.8 L57.2,65.5 L42.8,65.5 L42.8,63.8 C42.8,61.6 42,59.3 40.5,57.8 C37.2,54.5 34,49.8 34,44 Z" fill={settings.bulbStrokeColor} />
                    </svg>
                  </div>
                </div>

                {/* Contact Body */}
                <div className="space-y-2.5 text-left pt-3 border-t border-slate-800/80">
                  <div className="flex items-center gap-2 text-[10px] text-slate-300">
                    <User className="w-3 h-3 text-indigo-400" />
                    <span>Representative Officer</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-slate-300">
                    <Mail className="w-3 h-3 text-indigo-400" />
                    <span>corporate@edisonamp.com</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-slate-300">
                    <Phone className="w-3 h-3 text-indigo-400" />
                    <span>+1 (800) 555-AMP-WORK</span>
                  </div>
                </div>

                {/* Footer URL representation */}
                <div className="flex justify-between items-center text-[8px] text-slate-500 font-mono">
                  <span>HQ | LED LIGHTS & HVLS FANS</span>
                  <span className="text-white hover:underline">www.edisonamp.com</span>
                </div>
              </div>
            </button>
            <span className="text-[10px] text-slate-500 font-mono mt-3 text-center">
              * Click the card to flip it and view operational contacts
            </span>
          </div>
        )}

        {/* FULFILLMENT SHIPPING KRAFT BOX */}
        {activeMockup === 'package' && (
          <div className="w-full max-w-md bg-amber-900/10 rounded-xl p-8 flex justify-center items-center shadow-inner relative overflow-hidden animate-fade-in min-h-[320px]">
            {/* Box container representation with textured background */}
            <div className="w-72 h-56 rounded-lg bg-[linear-gradient(135deg,#CCA172,#A57C50)] border-b-8 border-r-8 border-amber-950/20 shadow-2xl relative flex flex-col justify-between p-6 overflow-hidden">
              {/* Kraft Paper fiber noise simulation overlay */}
              <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-overlay"
                style={{
                  backgroundImage: `radial-gradient(#000 10%, transparent 10%), radial-gradient(#fff 10%, transparent 10%)`,
                  backgroundSize: '4px 4px',
                }}
              />
              
              {/* Top packing tape */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-full bg-amber-950/40 mix-blend-multiply opacity-65 pointer-events-none" />

              {/* Warehouse Fragile / Handle with care label top-right */}
              <div className="absolute top-4 right-4 bg-amber-100 text-amber-900 border-2 border-dashed border-amber-900 text-[8px] font-extrabold uppercase px-2 py-0.5 rounded tracking-widest leading-none rotate-6 select-none opacity-90">
                FRAGILE GLASS
              </div>

              {/* Eco label top-left */}
              <div className="text-[9px] font-mono text-amber-950 font-extrabold uppercase tracking-wide opacity-80 text-left">
                📦 ECO-LOGISTICS SHIPMENT
              </div>

              {/* Centered screen stencil. Industrial brands print in high contrast pure block black on Kraft. */}
              <div className="h-16 w-full scale-[0.68] tracking-wider select-none origin-center p-1.5 my-auto bg-amber-950/10 rounded-md backdrop-blur-[0.5px] border border-amber-950/10 flex items-center justify-center">
                <LogoRenderer 
                  settings={{
                    ...settings,
                    backgroundColor: 'transparent',
                    primaryColor: '#1C1917', // Stone 900 custom screen-printing ink
                    ampColor: '#1C1917',
                    oColor: '#1C1917',
                    bulbStrokeColor: '#1C1917',
                    // Transparent filament dots or single matching dark color!
                    dotTopColor: '#1C1917',
                    dotMiddleColor: '#1C1917',
                    dotBottomColor: '#1C1917',
                    taglineColor: '#292524',
                    taglineBarColor: '#1C1917',
                    dotGlow: false
                  }}
                />
              </div>

              {/* Box Barcode and signages */}
              <div className="flex justify-between items-end pt-2 border-t border-amber-950/15 opacity-70">
                <div className="space-y-1 text-left">
                  <div className="w-20 h-4 bg-amber-950 flex flex-row items-center gap-0.5 justify-around px-1">
                    {/* Barcode line simulation */}
                    <span className="w-1.5 h-full bg-amber-400" />
                    <span className="w-0.5 h-full bg-amber-400" />
                    <span className="w-1 h-full bg-amber-400" />
                    <span className="w-1.5 h-full bg-amber-400" />
                    <span className="w-0.5 h-full bg-amber-400" />
                    <span className="w-2 h-full bg-amber-400" />
                    <span className="w-0.5 h-full bg-amber-400" />
                  </div>
                  <span className="text-[7px] font-mono text-amber-950 font-bold tracking-widest block">HVLS-FAN-SYSTEMS</span>
                </div>

                <div className="text-right text-[7px] font-mono text-amber-950 font-extrabold leading-none">
                  MADE IN USA<br />220V INDUSTRIAL
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SMARTPHONE APP SPLASH SCREEN */}
        {activeMockup === 'smartphone' && (
          <div className="w-full max-w-sm flex justify-center animate-fade-in p-2">
            {/* Phone outline */}
            <div className="w-60 h-[400px] rounded-3xl bg-slate-900 border-4 border-slate-750 p-2.5 shadow-2xl relative flex flex-col justify-between overflow-hidden">
              {/* Speaker Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-4.5 bg-slate-900 rounded-b-xl flex justify-center items-center select-none z-30">
                <span className="w-8 h-1 bg-slate-800 rounded-full" />
              </div>

              {/* In App display area */}
              <div className="flex-1 rounded-2xl relative overflow-hidden flex flex-col justify-between p-4 bg-slate-950 py-10"
                style={{ background: `radial-gradient(ellipse at center, ${settings.backgroundColor} 40%, #030712 100%)` }}
              >
                {/* Signal/Battery status bar representation */}
                <div className="absolute top-2 left-6 right-6 flex justify-between items-center text-[7.5px] font-mono text-white/50 select-none z-20">
                  <span>9:41 AM</span>
                  <div className="flex items-center gap-1">
                    <span>LTE</span>
                    <span className="w-3 h-1.5 rounded-sm border border-white/50 inline-block bg-emerald-400" />
                  </div>
                </div>

                {/* Background lighting flare */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl animate-pulse pointer-events-none" />

                {/* Main startup presentation */}
                <div className="my-auto flex flex-col items-center justify-center space-y-3 z-10 w-full text-center">
                  <div className="h-16 w-full scale-[0.6] origin-center -my-2.5 shrink-0">
                    <LogoRenderer settings={settings} />
                  </div>
                  
                  {/* Small app connecting progress indicator */}
                  <div className="flex items-center gap-1.5 pt-6 justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>

                {/* Splash Sign off */}
                <div className="text-center space-y-1 selection:bg-slate-800">
                  <span className="text-[8px] font-mono tracking-widest uppercase text-white/40 block">Edison Amp Smart Link App</span>
                  <span className="text-[7.5px] font-bold text-indigo-400 uppercase tracking-widest block">Secure Electrical Grid Node v1.42</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
