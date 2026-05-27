import React from 'react';
import { TabId } from '../types';
import { ShieldAlert, CreditCard, Laptop, Wrench, ShieldCheck, HardDrive, RefreshCw } from 'lucide-react';

interface HeroProps {
  setActiveTab: (tab: TabId) => void;
}

export default function Hero({ setActiveTab }: HeroProps) {
  return (
    <section className="bg-gradient-to-b from-slate-50 to-white pt-10 pb-16 md:py-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-blue-700 text-xs font-semibold">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
              ISO 27001 Certified Service Desk
            </div>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Protect Your Office IT with <span className="text-blue-600 font-bold">Annual Maintenance Contracts</span>
            </h1>
            
            <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
              A computer AMC from <strong className="text-slate-950 font-medium">Compute India</strong> ensures routine preventative upkeep, instant online debug sessions, on-site hardware triage and immediate resolution of IT problems before they disrupt your productivity.
            </p>

            <div className="bg-amber-50/70 border border-amber-100/80 rounded-xl p-5 max-w-2xl shadow-sm">
              <div className="flex gap-4">
                <div className="bg-amber-100/50 p-2.5 rounded-lg text-amber-700 h-10 w-10 flex items-center justify-center shrink-0">
                  <CreditCard className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-medium text-[15px] text-amber-900">Why an AMC is Critical for Savings</h3>
                  <p className="text-xs text-amber-800/95 leading-relaxed mt-1">
                    Without an AMC in place, repairing system failouts can easily burn a hole in your pocket with massive surprise billing. Our AMC eliminates unpredictable fee spikes, offering professional care starting at a flat, low-cost rate. Never pay a huge on-call invoice again!
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => setActiveTab(TabId.PACKAGES)}
                className="px-6 py-3.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 active:scale-[0.98] transition-all text-center shadow-lg shadow-blue-600/20 text-sm"
              >
                Explore AMC Business Packages
              </button>
              <button
                onClick={() => setActiveTab(TabId.CALCULATOR)}
                className="px-6 py-3.5 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 active:scale-[0.98] transition-all text-center text-sm"
              >
                Instant Price Calculator
              </button>
              <button
                onClick={() => setActiveTab(TabId.BOOKING)}
                className="px-6 py-3.5 bg-white border border-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-all text-center text-sm"
              >
                Simulate Remote Support
              </button>
            </div>

            {/* Quick trust bullet points */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6 border-t border-slate-100 pt-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4.5 w-4.5 text-blue-600 shrink-0" />
                <span className="text-xs font-semibold text-slate-700">99.9% Remote SLA</span>
              </div>
              <div className="flex items-center gap-2">
                <Wrench className="h-4.5 w-4.5 text-blue-600 shrink-0" />
                <span className="text-xs font-semibold text-slate-700">Genuine Spares Audit</span>
              </div>
              <div className="flex items-center gap-2">
                <Laptop className="h-4.5 w-4.5 text-blue-600 shrink-0" />
                <span className="text-xs font-semibold text-slate-700">Laptops, AIOs & Routers</span>
              </div>
            </div>

          </div>

          {/* Interactive visual collage/teaser */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-blue-100 blur-3xl opacity-30 rounded-full translate-x-12 translate-y-6"></div>
            
            <div className="relative space-y-4">
              
              {/* Primary Teaser Box */}
              <div className="bg-white border border-slate-100 rounded-2xl shadow-xl p-6">
                <div className="flex items-center justify-between border-b border-slate-50 pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
                    <span className="text-xs font-mono font-bold tracking-wider text-emerald-600 uppercase">Live Systems Telemetry</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">CI-SYSTEM DIAG</span>
                </div>
                
                <div className="space-y-3 font-mono text-xs text-slate-600">
                  <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100/50">
                    <div className="flex items-center gap-2">
                      <Laptop className="h-4 w-4 text-blue-500" />
                      <span>Diagnostics Routine</span>
                    </div>
                    <span className="text-emerald-600 font-semibold">[ OK ]</span>
                  </div>
                  
                  <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100/50">
                    <div className="flex items-center gap-2">
                      <HardDrive className="h-4 w-4 text-blue-500" />
                      <span>Security & Malware Block</span>
                    </div>
                    <span className="text-emerald-600 font-semibold">[ SECURE ]</span>
                  </div>

                  <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100/50">
                    <div className="flex items-center gap-2">
                      <RefreshCw className="h-4 w-4 text-amber-500 animate-spin" style={{ animationDuration: '4s' }} />
                      <span>Monthly Inspection</span>
                    </div>
                    <span className="text-blue-600 font-semibold">[ SCHEDULED ]</span>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-blue-50 border border-blue-100 rounded-lg flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">Estimated Setup Time</p>
                    <p className="font-display font-bold text-slate-900 text-sm">Under 2 hours deployment</p>
                  </div>
                  <span className="text-xs bg-blue-600 text-white font-bold py-1 px-2.5 rounded">Fast SLA</span>
                </div>
              </div>

              {/* Emergency Service Callout Widget */}
              <div className="bg-slate-900 text-white rounded-2xl shadow-xl p-6 relative overflow-hidden">
                <div className="absolute right-0 bottom-0 opacity-10 translate-y-6 translate-x-2">
                  <Wrench className="h-40 w-40 stroke-[1.5]" />
                </div>
                <div className="relative z-10 space-y-3">
                  <div className="bg-blue-600/20 text-blue-400 font-bold text-[10px] uppercase tracking-widest inline-block px-2.5 py-1 rounded">
                    SLA Guarantee
                  </div>
                  <p className="font-display text-lg font-bold text-slate-100 leading-snug">
                    Emergency Repair or Offline Software Support Instance
                  </p>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    Have an urgent bug or server system lockout? Try raising an instant simulated remote patch query below to see how our engineers deploy solutions.
                  </p>
                  <div className="flex items-baseline justify-between pt-1">
                    <div>
                      <span className="text-[10px] block text-slate-500">Instance Warranty</span>
                      <span className="font-semibold text-sm text-emerald-400">7 Days Complete</span>
                    </div>
                    <button 
                      onClick={() => setActiveTab(TabId.BOOKING)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-500 active:scale-95 text-xs font-bold text-white rounded-lg transition-all"
                    >
                      Diagnose Now &rarr;
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
