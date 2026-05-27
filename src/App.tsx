import React, { useState } from 'react';
import { TabId } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Packages from './components/Packages';
import Calculator from './components/Calculator';
import SupportPortal from './components/SupportPortal';
import SecondaryPages from './components/SecondaryPages';
import Footer from './components/Footer';
import { 
  ShieldCheck, 
  Search, 
  PhoneCall, 
  Laptop, 
  FileCheck, 
  HelpCircle, 
  Users, 
  Clock, 
  Check, 
  Server,
  ArrowRight
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>(TabId.HOME);
  
  // Pipeline states to pass values from Pricing cards / Calculator straight to support desk
  const [preselectedPackage, setPreselectedPackage] = useState<string>('');
  const [calculationDetails, setCalculationDetails] = useState<string>('');

  const handlePreSelect = (pkgId: string) => {
    setPreselectedPackage(pkgId);
    setCalculationDetails('');
  };

  const handleCalculationDetails = (details: string) => {
    setCalculationDetails(details);
    setPreselectedPackage('');
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* Dynamic Header */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Body Grid */}
      <main className="flex-1">
        
        {/* Render Home Tab */}
        {activeTab === TabId.HOME && (
          <div className="space-y-0">
            {/* Elegant Hero Slider */}
            <Hero setActiveTab={setActiveTab} />

            {/* Quick Benefits Grid (Why Choose Us) */}
            <section className="py-16 bg-slate-50 border-y border-slate-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <h2 className="font-display text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Why Hundreds of Firms in Delhi NCR Rely on Compute India
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-2">
                    A dedicated team, strict SLA targets, and genuine parts audited on every tick-request.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {/* Item 1 */}
                  <div className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm space-y-3.5">
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit">
                      <Clock className="h-5 w-5" />
                    </div>
                    <h3 className="font-display font-bold text-base text-slate-850">Under 45-Minute Support</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      We offer rapid screen-share remote assistance for any operating system or general software glitch. Diagnostics are initiated securely.
                    </p>
                  </div>

                  {/* Item 2 */}
                  <div className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm space-y-3.5">
                    <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl w-fit">
                      <FileCheck className="h-5 w-5" />
                    </div>
                    <h3 className="font-display font-bold text-base text-slate-850">Certified Preventative Inspections</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Unlike generic technicians, we schedule official Monthly Preventative Support visits to clean dust off chips and audit driver integrity before issues crop up.
                    </p>
                  </div>

                  {/* Item 3 */}
                  <div className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm space-y-3.5">
                    <div className="p-3 bg-slate-900 text-white rounded-xl w-fit">
                      <Users className="h-5 w-5" />
                    </div>
                    <h3 className="font-display font-bold text-base text-slate-850">Account Managers Allocated</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      All Delhi & Noida Business AMC tiers are assigned a permanent local manager to coordinate technician dispatches and organize hardware billing.
                    </p>
                  </div>
                </div>

              </div>
            </section>

            {/* In-Context Action Banner */}
            <section className="py-12 bg-white">
              <div className="max-w-4xl mx-auto px-4 text-center space-y-5">
                <span className="text-[10px] font-bold text-blue-600 tracking-wider bg-blue-50 px-3 py-1 rounded-full uppercase">
                  Service Pricing Transparency
                </span>
                <h2 className="font-display text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                  Unpredictable Repair Invoices Burning a Hole in Your Pocket?
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-2xl mx-auto">
                  A minor server glitch or motherboard replacement can run up hundreds of rupees under ad-hoc services. Our flat, transparent annual rates protect your cashflow. Try drafting an estimate below.
                </p>
                
                <div className="flex gap-3 justify-center pt-2">
                  <button
                    onClick={() => setActiveTab(TabId.PACKAGES)}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-xs transition-all shadow-md shadow-blue-600/10"
                  >
                    View Plan Tiers
                  </button>
                  <button
                    onClick={() => setActiveTab(TabId.CALCULATOR)}
                    className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-xs transition-all"
                  >
                    Use Cost Estimator
                  </button>
                </div>
              </div>
            </section>

            {/* Quick Pricing Teaser Column (Brief summary matching user request) */}
            <section className="py-14 bg-slate-50 border-t border-slate-100">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="font-display font-black text-2xl text-slate-900 leading-tight">
                      Standard AMC Plans Applicable for Delhi & NCR
                    </h3>
                    <p className="text-xs text-slate-550 mt-2.5 leading-relaxed">
                      We support Computer Towers, Office Laptops, All-in-One (AIO) computers, printers, and switches. Pricing is derived based on device volume tiers.
                    </p>
                    
                    <ul className="space-y-2 mt-5 text-xs">
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-emerald-500" />
                        <span><strong>Quick Fix:</strong> Rs. 600/- per computer support instance</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-emerald-500" />
                        <span><strong>Delhi (5-10 PCs):</strong> Rs. 2,000/- annually per device</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-emerald-500" />
                        <span><strong>Noida & NCR (5-10 PCs):</strong> Rs. 2,400/- annually per device</span>
                      </li>
                    </ul>

                    <button
                      onClick={() => setActiveTab(TabId.PACKAGES)}
                      className="mt-6 font-bold text-xs text-blue-600 flex items-center gap-1 hover:text-blue-700 hover:underline"
                    >
                      Compare full feature comparison matrices <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-slate-100/90 shadow-sm space-y-4">
                    <span className="text-[9px] uppercase tracking-wider font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded">SLA Response Guarantee</span>
                    <h4 className="font-display font-bold text-base text-slate-850">Emergency Technician Dispatch Status</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Our contracts guarantee an <strong>online remote response connection under 45 minutes</strong>, and physical on-site engineers dispatched to your location within 24 business hours as standard.
                    </p>
                    <div className="pt-2">
                      <button
                        onClick={() => setActiveTab(TabId.BOOKING)}
                        className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all text-center block"
                      >
                        Raise Simulated Support Incident Setup
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Render Services Tab */}
        {activeTab === TabId.SERVICES && (
          <Services setActiveTab={setActiveTab} setPreselectedPackage={handlePreSelect} />
        )}

        {/* Render Packages Tab */}
        {activeTab === TabId.PACKAGES && (
          <Packages setActiveTab={setActiveTab} setPreselectedPackage={handlePreSelect} />
        )}

        {/* Render Calculator Tab */}
        {activeTab === TabId.CALCULATOR && (
          <Calculator setActiveTab={setActiveTab} setCalculationDetails={handleCalculationDetails} />
        )}

        {/* Render Booking Tab */}
        {activeTab === TabId.BOOKING && (
          <SupportPortal 
            preselectedPackage={preselectedPackage} 
            calculationDetails={calculationDetails} 
          />
        )}

        {/* Render Secondary Pages */}
        {(activeTab === TabId.ABOUT || activeTab === TabId.LOCATIONS || activeTab === TabId.POLICIES) && (
          <SecondaryPages activeTab={activeTab} setActiveTab={setActiveTab} />
        )}

      </main>

      {/* Dynamic Footer */}
      <Footer setActiveTab={setActiveTab} setPreselectedPackage={handlePreSelect} />

    </div>
  );
}

