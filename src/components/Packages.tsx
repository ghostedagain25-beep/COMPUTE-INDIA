import React, { useState } from 'react';
import { AMC_PACKAGES } from '../data/amcData';
import { TabId, AMCPackage } from '../types';
import { Check, X, Building, Info, Server, Shield, Laptop, ArrowRight } from 'lucide-react';

interface PackagesProps {
  setActiveTab: (tab: TabId) => void;
  setPreselectedPackage: (pkgId: string) => void;
}

export default function Packages({ setActiveTab, setPreselectedPackage }: PackagesProps) {
  // Device count setting: 
  // 'small' = 5-10 PCs
  // 'medium' = 11-25 PCs
  // 'large' = 25+ PCs
  const [deviceTier, setDeviceTier] = useState<'small' | 'medium' | 'large'>('small');

  const getPriceForPackageTier = (pkg: AMCPackage) => {
    if (pkg.id === 'quick-fix') {
      if (deviceTier === 'large') return { price: 'Call for Details', note: 'Standard charges apply' };
      return { price: 'Rs. 600/-*', note: 'Per Computer Support Instance' };
    }

    if (pkg.id === 'delhi-corp') {
      if (deviceTier === 'small') return { price: 'Rs. 2000/-*', note: 'Annually Per Device' };
      if (deviceTier === 'medium') return { price: 'Rs. 1800/-*', note: 'Annually Per Device' };
      return { price: 'Custom Quote', note: '25+ PCs Call for special volume discount' };
    }

    if (pkg.id === 'noida-ncr-corp') {
      if (deviceTier === 'small') return { price: 'Rs. 2400/-*', note: 'Annually Per Device' };
      if (deviceTier === 'medium') return { price: 'Rs. 2200/-*', note: 'Annually Per Device' };
      return { price: 'Custom Quote', note: '25+ PCs Call for special volume discount' };
    }

    return { price: 'N/A', note: '' };
  };

  const handleSelectPackage = (pkgId: string) => {
    setPreselectedPackage(pkgId);
    setActiveTab(TabId.BOOKING);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-16 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Transparent Pricing Structured for Your Infrastructure
          </h2>
          <p className="text-sm md:text-base text-slate-500 mt-3 leading-relaxed">
            Choose from tailored Computer AMC tiers. Our services support Desktops, Laptops, Printers, AIOs and basic network alignments.
          </p>

          {/* Toggle Controls */}
          <div className="mt-8 inline-flex items-center p-1.5 bg-slate-100 rounded-xl">
            <button
              onClick={() => setDeviceTier('small')}
              className={`px-4 py-2.5 text-xs font-semibold rounded-lg transition-all ${
                deviceTier === 'small' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              5 - 10 Computers
            </button>
            <button
              onClick={() => setDeviceTier('medium')}
              className={`px-4 py-2.5 text-xs font-semibold rounded-lg transition-all ${
                deviceTier === 'medium' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              11 - 25 Computers
            </button>
            <button
              onClick={() => setDeviceTier('large')}
              className={`px-4 py-2.5 text-xs font-semibold rounded-lg transition-all ${
                deviceTier === 'large' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              25+ Computers (Enterprise)
            </button>
          </div>
        </div>

        {/* Dynamic Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {AMC_PACKAGES.map((pkg) => {
            const isDelhi = pkg.id === 'delhi-corp';
            const pricingInfo = getPriceForPackageTier(pkg);

            return (
              <div
                key={pkg.id}
                className={
                  isDelhi
                    ? "flex flex-col bg-white rounded-xl border-2 border-blue-600 shadow-xl overflow-hidden relative transition-all hover:scale-[1.01] hover:shadow-2xl"
                    : "flex flex-col bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden transition-all hover:scale-[1.01] hover:shadow-2xl"
                }
              >
                {isDelhi && (
                  <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-black px-2 py-1 uppercase rounded-bl-lg tracking-wider">
                    Most Popular
                  </div>
                )}

                {/* Styled Header block from Professional Polish */}
                {isDelhi ? (
                  <div className="bg-blue-700 p-4 text-white text-center">
                    <h3 className="text-xl font-bold uppercase tracking-wider font-display">{pkg.name}</h3>
                    <p className="text-blue-200 text-xs italic font-sans">{pkg.coverage}</p>
                  </div>
                ) : (
                  <div className="bg-slate-800 p-4 text-white text-center">
                    <h3 className="text-xl font-bold uppercase tracking-wider font-display">{pkg.name}</h3>
                    <p className="text-slate-400 text-xs italic font-sans">{pkg.coverage}</p>
                  </div>
                )}

                <div className="p-6 flex flex-col flex-grow">
                  {/* Dynamic Pricing Display formatted like design HTML */}
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold text-slate-900 font-mono">
                      {pricingInfo.price.includes('600') ? '₹600' : pricingInfo.price.includes('2000') ? '₹2000' : pricingInfo.price.includes('2400') ? '₹2400' : pricingInfo.price}
                    </span>
                    <span className="text-slate-500 text-sm font-sans font-medium">
                      {pkg.id === 'quick-fix' ? ' / Instance' : ' / Device / Year'}
                    </span>
                    {!(pricingInfo.price.includes('Quote') || pricingInfo.price.includes('Detail')) && (
                      <span className="text-xs text-slate-400 block font-sans mt-1">({pricingInfo.note})</span>
                    )}
                  </div>

                  {/* Key SLA Metric Highlights styled neatly */}
                  <div className="space-y-3.5 mb-6 text-xs text-slate-600">
                    <div className="flex justify-between items-center py-1 border-b border-slate-100">
                      <span className="text-slate-500">Work Timings:</span>
                      <span className="font-mono text-[11px] font-semibold text-slate-800">{pkg.timings}</span>
                    </div>
                    <div className="flex justify-between items-start py-1 border-b border-slate-100 gap-2">
                      <span className="text-slate-500">SLA Response:</span>
                      <span className="font-mono text-[11px] font-semibold text-slate-800 text-right">{pkg.responseTime}</span>
                    </div>
                    <div className="flex justify-between items-start py-1 border-b border-slate-100 gap-2">
                      <span className="text-slate-500">Extra Site Visits:</span>
                      <span className="font-mono text-[11px] font-medium text-slate-700 text-right">{pkg.extraSiteVisit}</span>
                    </div>
                    <div className="flex justify-between items-center py-1 border-b border-slate-100">
                      <span className="text-slate-900 font-semibold">Networking Support:</span>
                      <span className="font-mono text-[11px] font-bold text-slate-800">{pkg.networking}</span>
                    </div>
                    <div className="flex justify-between items-center py-1 border-b border-slate-100">
                      <span className="text-slate-500">Scheduled Visit:</span>
                      <span className="font-mono text-[11px] font-semibold text-slate-700">{pkg.complementaryVisit}</span>
                    </div>
                    <div className="flex justify-between items-center py-1 border-b border-slate-100">
                      <span className="text-slate-500">Dedicated Manager:</span>
                      <span className="font-mono text-[11px] font-semibold text-slate-700">{pkg.accountManager}</span>
                    </div>
                  </div>

                  {/* Bullets List of Included Features */}
                  <div className="mt-auto pt-4 border-t border-slate-100">
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2.5">Key Terms & Exclusions</p>
                    <ul className="space-y-2 mb-6">
                      {pkg.features.map((feat, index) => (
                        <li key={index} className="flex gap-2 text-xs text-slate-600 leading-normal">
                          <Check className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {isDelhi ? (
                      <button
                        onClick={() => handleSelectPackage(pkg.id)}
                        className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-md transition-all active:scale-[0.98] text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                      >
                        Secure Your Office
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <button
                        onClick={() => handleSelectPackage(pkg.id)}
                        className="w-full py-3 bg-slate-100 text-slate-850 font-bold rounded-lg hover:bg-slate-200 transition-all active:scale-[0.98] text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                      >
                        {pkg.id === 'quick-fix' ? 'Get It Now' : 'Secure Noida Office'}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Small Notice */}
        <div className="mt-10 p-4 rounded-xl bg-slate-50 border border-slate-100/80 text-center max-w-4xl mx-auto">
          <p className="text-[11px] text-slate-500 leading-normal">
            * Above mentioned plans are primarily applicable for <strong>Delhi East & Delhi North West</strong>. Rates for remote suburbs, critical file servers, or legacy printers might have small adjustments. In Delhi, site visits extra charges are Rs. 300, and for Noida & NCR they are Rs. 350. Networking basic configuration is included for up to 1 central switch.
          </p>
        </div>

      </div>
    </section>
  );
}
