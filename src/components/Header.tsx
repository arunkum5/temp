import React from 'react';
import { Lightbulb, Sparkles, FileCode, CheckCircle } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-slate-950 border-b border-slate-800 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 select-none">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Lightbulb className="w-5.5 h-5.5 text-white animate-pulse" />
        </div>
        <div className="text-left">
          <div className="flex items-center gap-2">
            <h1 className="text-md font-bold text-white tracking-wide uppercase">
              Edison Amp
            </h1>
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] uppercase font-bold px-2 py-0.5 rounded-full flex items-center gap-1.5 shadow-sm">
              <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
              Production Vector Ready
            </span>
          </div>
          <p className="text-[11px] text-slate-400 font-medium">
            Interactive Typography Builder & Vector Exporter for Lights & Fans Brand Identity
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3.5 text-xs text-slate-400 font-mono">
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-850 rounded-lg px-3 py-1.5">
          <FileCode className="w-3.5 h-3.5 text-indigo-400" />
          <span>No Images • Plain SVG Vectors Only</span>
        </div>
        <div className="hidden md:flex items-center gap-1.5 bg-slate-900 border border-slate-850 rounded-lg px-3 py-1.5 text-emerald-400">
          <CheckCircle className="w-3.5 h-3.5" />
          <span>SVG 1.1 Compliant</span>
        </div>
      </div>
    </header>
  );
}
