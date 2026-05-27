import React, { useState, useEffect } from 'react';
import { TabId } from '../types';
import { Calculator as CalcIcon, RefreshCw, ShieldAlert, BadgeCheck, HelpCircle, ArrowRight } from 'lucide-react';

interface CalculatorProps {
  setActiveTab: (tab: TabId) => void;
  setCalculationDetails: (details: string) => void;
}

export default function Calculator({ setActiveTab, setCalculationDetails }: CalculatorProps) {
  // Quantities
  const [desktops, setDesktops] = useState<number>(5);
  const [laptops, setLaptops] = useState<number>(2);
  const [servers, setServers] = useState<number>(0);
  const [printers, setPrinters] = useState<number>(1);
  const [networkBoxes, setNetworkBoxes] = useState<number>(1);

  // Constants per device rate (standard annually)
  const RATES = {
    desktop: 1800,
    laptop: 2000,
    server: 8500,
    printer: 1200,
    network: 1500,
  };

  // Region and contract options
  const [region, setRegion] = useState<'delhi' | 'noida' | 'other_ncr'>('delhi');
  const [contractType, setContractType] = useState<'non-comprehensive' | 'comprehensive' | 'remote-only'>('non-comprehensive');

  // Calculated state
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const [monthlyCost, setMonthlyCost] = useState<number>(0);
  const [savePercentage, setSavePercentage] = useState<number>(0);

  useEffect(() => {
    // Base Calculation
    let baseSum = 
      (desktops * RATES.desktop) + 
      (laptops * RATES.laptop) + 
      (servers * RATES.server) + 
      (printers * RATES.printer) + 
      (networkBoxes * RATES.network);

    // Apply Region Multiplier
    // Delhi is baseline, Noida is 1.1x, other NCR is 1.25x (due to transport and distance)
    let regionMultiplier = 1.0;
    if (region === 'noida') regionMultiplier = 1.1;
    if (region === 'other_ncr') regionMultiplier = 1.25;

    // Apply Contract Depth Multiplier
    // Comprehensive covers parts and labor: 1.8x
    // Non-Comprehensive represents software & inspection: 1.0x
    // Remote Only represents software only via screen share: 0.6x
    let contractMultiplier = 1.0;
    if (contractType === 'comprehensive') contractMultiplier = 1.8;
    if (contractType === 'remote-only') contractMultiplier = 0.6;

    let calculatedTotal = Math.round(baseSum * regionMultiplier * contractMultiplier);

    // Apply bulk discount on high quantity
    const totalDevices = desktops + laptops + servers + printers + networkBoxes;
    if (totalDevices > 15) {
      calculatedTotal = Math.round(calculatedTotal * 0.9); // 10% volume discount
    } else if (totalDevices > 30) {
      calculatedTotal = Math.round(calculatedTotal * 0.82); // 18% volume discount
    }

    setTotalPrice(calculatedTotal);
    setMonthlyCost(Math.round(calculatedTotal / 12));

    // Calculate simulated savings vs surprise ad-hoc repairs
    // Standard technician on-call fees in NCR is ~ Rs. 400 per visit, plus software setup Rs. 800, plus parts.
    // We simulate safe savings
    const baseRepairsCost = (totalDevices * 3500); // Average of 2.5 failouts per year per machine ad-hoc
    const savingPercent = Math.round(((baseRepairsCost - calculatedTotal) / baseRepairsCost) * 100);
    setSavePercentage(savingPercent > 0 ? savingPercent : 45);

  }, [desktops, laptops, servers, printers, networkBoxes, region, contractType]);

  const handleApplyEstimate = () => {
    const details = `Estimated AMC Draft:\n- Region: ${region.toUpperCase()}\n- Contract Option: ${contractType.toUpperCase()}\n- Quantities: Desktops(${desktops}), Laptops(${laptops}), Servers(${servers}), Printers(${printers}), Networks(${networkBoxes})\n- Calculated Estimate: Rs. ${totalPrice}/- Annually`;
    setCalculationDetails(details);
    setActiveTab(TabId.BOOKING);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const increment = (setter: React.Dispatch<React.SetStateAction<number>>, val: number) => {
    setter(prev => Math.max(0, prev + val));
  };

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex p-2 bg-blue-100/50 rounded-lg text-blue-600 mb-3.5">
            <CalcIcon className="h-6 w-6" />
          </div>
          <h2 className="font-display text-3xl font-extrabold text-slate-900 tracking-tight">
            Instant Annual Maintenance Contract Estimate
          </h2>
          <p className="text-xs md:text-sm text-slate-500 mt-2 leading-relaxed max-w-xl mx-auto">
            Calculate your operational pricing based on your office count. Receive transparent estimates instantly, without entering hidden registration gates.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Inputs Section */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-100/80 p-6 md:p-8 shadow-sm space-y-6">
            
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 border-b border-slate-50 pb-2">
              1. Hardware Configurations
            </h3>

            {/* Inputs Grid */}
            <div className="space-y-4">
              
              {/* Desktops */}
              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Workspace Desktops</span>
                  <span className="text-[10px] text-slate-400">Regular cabinet PCs / Towers @ ~1,800/yr</span>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => increment(setDesktops, -1)} className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-700 hover:bg-slate-100 active:scale-90 select-none">-</button>
                  <span className="font-mono font-bold text-sm text-slate-900 w-6 text-center">{desktops}</span>
                  <button onClick={() => increment(setDesktops, 1)} className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-700 hover:bg-slate-100 active:scale-90 select-none">+</button>
                </div>
              </div>

              {/* Laptops */}
              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Laptops / MacBooks</span>
                  <span className="text-[10px] text-slate-400">Notebook systems / AIO Computers @ ~2,000/yr</span>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => increment(setLaptops, -1)} className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-700 hover:bg-slate-100 active:scale-90 select-none">-</button>
                  <span className="font-mono font-bold text-sm text-slate-900 w-6 text-center">{laptops}</span>
                  <button onClick={() => increment(setLaptops, 1)} className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-700 hover:bg-slate-100 active:scale-90 select-none">+</button>
                </div>
              </div>

              {/* Servers */}
              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Active Office Servers</span>
                  <span className="text-[10px] text-slate-400">Windows Server / NAS file units / Backup DB @ ~8,500/yr</span>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => increment(setServers, -1)} className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-700 hover:bg-slate-100 active:scale-90 select-none">-</button>
                  <span className="font-mono font-bold text-sm text-slate-900 w-6 text-center">{servers}</span>
                  <button onClick={() => increment(setServers, 1)} className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-700 hover:bg-slate-100 active:scale-90 select-none">+</button>
                </div>
              </div>

              {/* Printers */}
              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Network Printers / Scanners</span>
                  <span className="text-[10px] text-slate-400">Laser multi-function scanners @ ~1,200/yr</span>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => increment(setPrinters, -1)} className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-700 hover:bg-slate-100 active:scale-90 select-none">-</button>
                  <span className="font-mono font-bold text-sm text-slate-900 w-6 text-center">{printers}</span>
                  <button onClick={() => increment(setPrinters, 1)} className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-700 hover:bg-slate-100 active:scale-90 select-none">+</button>
                </div>
              </div>

              {/* Network Boxes */}
              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Wi-Fi Router / Network Switch Hubs</span>
                  <span className="text-[10px] text-slate-400">LAN connectivity distribution points @ ~1,500/yr</span>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => increment(setNetworkBoxes, -1)} className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-700 hover:bg-slate-100 active:scale-90 select-none">-</button>
                  <span className="font-mono font-bold text-sm text-slate-900 w-6 text-center">{networkBoxes}</span>
                  <button onClick={() => increment(setNetworkBoxes, 1)} className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-700 hover:bg-slate-100 active:scale-90 select-none">+</button>
                </div>
              </div>

            </div>

            {/* Region Selection */}
            <div className="border-t border-slate-100 pt-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                2. Operational Hub Location
              </h4>
              <div className="grid sm:grid-cols-3 gap-3">
                <label className={`flex flex-col p-3 border rounded-xl cursor-pointer transition-all ${
                  region === 'delhi' ? 'border-blue-500 bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                }`}>
                  <input
                    type="radio"
                    name="region-opt"
                    checked={region === 'delhi'}
                    onChange={() => setRegion('delhi')}
                    className="sr-only"
                  />
                  <span className="text-xs font-bold text-slate-800">Delhi East/NW</span>
                  <span className="text-[10px] text-slate-500 mt-1">Base Pricing Matrix</span>
                </label>

                <label className={`flex flex-col p-3 border rounded-xl cursor-pointer transition-all ${
                  region === 'noida' ? 'border-blue-500 bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                }`}>
                  <input
                    type="radio"
                    name="region-opt"
                    checked={region === 'noida'}
                    onChange={() => setRegion('noida')}
                    className="sr-only"
                  />
                  <span className="text-xs font-bold text-slate-800">Noida & NCR</span>
                  <span className="text-[10px] text-slate-500 mt-1">1.1x SLA adjustment</span>
                </label>

                <label className={`flex flex-col p-3 border rounded-xl cursor-pointer transition-all ${
                  region === 'other_ncr' ? 'border-blue-500 bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                }`}>
                  <input
                    type="radio"
                    name="region-opt"
                    checked={region === 'other_ncr'}
                    onChange={() => setRegion('other_ncr')}
                    className="sr-only"
                  />
                  <span className="text-xs font-bold text-slate-800">Gurgaon Suburbs</span>
                  <span className="text-[10px] text-slate-500 mt-1">1.25x Commuting charge</span>
                </label>
              </div>
            </div>

            {/* Plan Depth Selection */}
            <div className="border-t border-slate-100 pt-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                3. SLA Contract Coverage Depth
              </h4>
              <div className="grid sm:grid-cols-3 gap-3">
                
                <label className={`flex flex-col p-3 border rounded-xl cursor-pointer transition-all ${
                  contractType === 'non-comprehensive' ? 'border-blue-500 bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                }`}>
                  <input
                    type="radio"
                    name="type-opt"
                    checked={contractType === 'non-comprehensive'}
                    onChange={() => setContractType('non-comprehensive')}
                    className="sr-only"
                  />
                  <span className="text-xs font-bold text-slate-800">Non-Comprehensive</span>
                  <span className="text-[10px] text-slate-550 mt-1">Labor + preventative checks covered. Parts billed extra.</span>
                </label>

                <label className={`flex flex-col p-3 border rounded-xl cursor-pointer transition-all ${
                  contractType === 'comprehensive' ? 'border-blue-500 bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                }`}>
                  <input
                    type="radio"
                    name="type-opt"
                    checked={contractType === 'comprehensive'}
                    onChange={() => setContractType('comprehensive')}
                    className="sr-only"
                  />
                  <span className="text-xs font-bold text-slate-800">Comprehensive</span>
                  <span className="text-[10px] text-slate-550 mt-1">Premium plan. Spare parts, chips, diagnostics, repairs completely included.</span>
                </label>

                <label className={`flex flex-col p-3 border rounded-xl cursor-pointer transition-all ${
                  contractType === 'remote-only' ? 'border-blue-500 bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                }`}>
                  <input
                    type="radio"
                    name="type-opt"
                    checked={contractType === 'remote-only'}
                    onChange={() => setContractType('remote-only')}
                    className="sr-only"
                  />
                  <span className="text-xs font-bold text-slate-800">Remote Only Support</span>
                  <span className="text-[10px] text-slate-550 mt-1">No physical engineer dispatch. Rapid online troubleshoot.</span>
                </label>

              </div>
            </div>

          </div>

          {/* Outputs Panel / Receipt Block */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-850 rounded-2xl p-6 md:p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <CalcIcon className="h-44 w-44" />
            </div>

            <div className="relative z-10 space-y-6">
              <div>
                <span className="text-[10px] font-bold text-blue-400 bg-blue-400/10 px-2.5 py-1 rounded uppercase tracking-wider">
                  Compute India Quotation Engine
                </span>
                <h3 className="font-display font-bold text-xl mt-3 text-slate-150">Annual Contract Draft</h3>
                <p className="text-slate-400 text-xs mt-1">
                  Draft estimate dynamically structured for your network inventory. This calculation operates via strict SLA rules.
                </p>
              </div>

              {/* Receipt Summary Itemized */}
              <div className="space-y-3.5 border-y border-slate-800 py-5 text-xs font-mono">
                <div className="flex justify-between text-slate-400">
                  <span>Desktops:</span>
                  <span className="text-slate-100">{desktops} units</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Laptops:</span>
                  <span className="text-slate-100">{laptops} units</span>
                </div>
                {servers > 0 && (
                  <div className="flex justify-between text-slate-400">
                    <span>Servers Diagnostics:</span>
                    <span className="text-slate-100">{servers} servers</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-400">
                  <span>Printers & Scanners:</span>
                  <span className="text-slate-100">{printers} system</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Switch Switchboards:</span>
                  <span className="text-slate-100">{networkBoxes} routers</span>
                </div>
                <div className="flex justify-between text-slate-400 border-t border-slate-800/60 pt-3">
                  <span>Coverage Multiplier:</span>
                  <span className="text-blue-400 font-semibold uppercase">{contractType}</span>
                </div>
              </div>

              {/* Mega Pricing */}
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wide block">Estimated Annual Premium</span>
                <div className="flex items-baseline gap-2.5 mt-1">
                  <span className="text-3xl font-black font-mono text-emerald-400">Rs. {totalPrice}/-</span>
                  <span className="text-xs text-slate-400">Annually (+Taxes)</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1.5">
                  <BadgeCheck className="h-4 w-4 text-emerald-400 inline shrink-0" />
                  <span>Roughly <strong>Rs. {monthlyCost}/-</strong> per month</span>
                </div>
              </div>

              {/* Simulated Savings Widget */}
              <div className="bg-blue-950/40 border border-blue-900/30 rounded-xl p-4 space-y-2">
                <p className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">
                  Preventative Safety Factor
                </p>
                <p className="text-xs text-slate-200">
                  Replacing items ad-hoc after severe breakdowns is estimated to cost around <strong className="text-red-400">Rs. {Math.round(totalPrice * 1.85)}/-</strong> custom repair bills.
                </p>
                <div className="flex items-center justify-between text-xs font-semibold pt-1">
                  <span>Estimated AMC Savings:</span>
                  <span className="text-emerald-400">Save ~ {savePercentage}% Annually</span>
                </div>
              </div>

              <button
                onClick={handleApplyEstimate}
                className="w-full py-4.5 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/10 flex items-center justify-center gap-2 text-xs"
              >
                Apply Estimate to Booking Request
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="text-[10px] text-slate-500 text-center leading-normal">
                No subscription commitments. Compute India contracts are signed physically after an engineer conducts an auditing visit of the computer states.
              </p>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
