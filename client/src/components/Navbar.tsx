import React from 'react';
import { Activity, Layers, Server, Cpu, ShieldCheck } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl px-4 sm:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-400 shadow-inner">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-slate-100 tracking-tight">
                Client Intelligence Analyzer
              </h1>
              <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                Multi-Agent AI
              </span>
            </div>
            <p className="text-xs text-slate-400 font-normal">
              Health Coaching Intelligence & Evidence-Based Insights
            </p>
          </div>
        </div>

        {/* System Architecture Flow Pill */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-[11px] font-medium text-slate-400">
          <div className="flex items-center gap-1 text-slate-300">
            <Layers className="w-3.5 h-3.5 text-sky-400" />
            <span>React UI</span>
          </div>
          <span className="text-slate-600 font-bold">→</span>
          <div className="flex items-center gap-1 text-slate-300">
            <Server className="w-3.5 h-3.5 text-emerald-400" />
            <span>Express API</span>
          </div>
          <span className="text-slate-600 font-bold">→</span>
          <div className="flex items-center gap-1 text-slate-300">
            <Cpu className="w-3.5 h-3.5 text-indigo-400" />
            <span>Python Agents</span>
          </div>
          <span className="text-slate-600 font-bold">→</span>
          <div className="flex items-center gap-1 text-emerald-400 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Groq LLM</span>
          </div>
        </div>

      </div>
    </header>
  );
};
