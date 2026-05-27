import React, { useState } from 'react';
import { TabId } from '../types';
import { SERVICE_LOCATIONS, FAQS } from '../data/amcData';
import { 
  Building, 
  MapPin, 
  ShieldCheck, 
  BookOpen, 
  HelpCircle, 
  Layers, 
  ChevronDown, 
  Phone, 
  Mail, 
  Info,
  Server,
  Laptop
} from 'lucide-react';

interface SecondaryPagesProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
}

export default function SecondaryPages({ activeTab, setActiveTab }: SecondaryPagesProps) {
  // Collapsible accordion for FAQS/Terms/Policies
  const [activeAccordion, setActiveAccordion] = useState<string | null>('faq-0');

  const toggleAccordion = (id: string) => {
    setActiveAccordion(prev => prev === id ? null : id);
  };

  const handleSitemapNav = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-16 bg-white font-sans border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= ABOUT US TAB CONTENT ================= */}
        {activeTab === TabId.ABOUT && (
          <div className="space-y-12">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <span className="text-[10px] font-bold text-blue-600 bg-blue-100/55 px-2.5 py-1 rounded uppercase tracking-wider">
                  Established IT Maintenance Partners
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
                  Compute India: Restoring Sanity & Security to Enterprise Systems Since 2012
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Compute India began as a dedicated local computer hardware consultancy in East Delhi. Over the past decade, we have expanded into Delhi North West, Noida, and NCR to become one of the premier Annual Maintenance Contract (AMC) specialists for fast-scaling offices, institutions, and home-offices.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Our core mission is straightforward: <strong>Protecting small and medium businesses from bloated, predatory IT repair invoices.</strong> By charging a low, transparent annual fee per device starting at Rs. 1,800/year, we protect your profit margins and ensure that system crashes are resolved in minutes rather than days.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100/80">
                    <span className="text-xs font-bold text-slate-900 block">Preventative Philosophy</span>
                    <span className="text-xs text-slate-550 block mt-1 leading-normal">
                      We do not wait for failure. Our standard contracts feature scheduled <strong>Monthly Preventative Support Visits</strong> to audit temperatures, clean dust, and update virus definitions.
                    </span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100/80">
                    <span className="text-xs font-bold text-slate-900 block">Experienced Technicians</span>
                    <span className="text-xs text-slate-550 block mt-1 leading-normal">
                      Every engineer under our corporate roster undergoes meticulous hardware vetting and holds official Microsoft/Cisco support credentials.
                    </span>
                  </div>
                </div>
              </div>

              {/* Graphic collage or card */}
              <div className="lg:col-span-5 bg-gradient-to-tr from-slate-900 to-slate-800 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent"></div>
                <div className="relative z-10 space-y-6">
                  
                  <div className="p-3.5 bg-blue-600 rounded-2xl w-fit text-white shadow-md">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  
                  <h3 className="font-display font-bold text-xl text-slate-100">Why corporate contracts with us avoid financial disasters:</h3>
                  
                  <ul className="space-y-4 text-xs text-slate-300">
                    <li className="flex gap-2 last:border-0 pb-3 border-b border-slate-800/80">
                      <span className="text-blue-400 font-bold">●</span>
                      <span><strong>Constant Remote Access:</strong> Less than 45 mins ticket resolution via screen-share.</span>
                    </li>
                    <li className="flex gap-2 last:border-0 pb-3 border-b border-slate-800/80">
                      <span className="text-blue-400 font-bold">●</span>
                      <span><strong>Account Manager Allocation:</strong> One permanent contact point for dispatch & SLA updates.</span>
                    </li>
                    <li className="flex gap-2 last:border-0">
                      <span className="text-blue-400 font-bold">●</span>
                      <span><strong>Comprehensive Hardware Insurance:</strong> Swap broken fans, RAM components, laptop keyboards with genuine spares without paying a huge bill every time.</span>
                    </li>
                  </ul>

                  <button
                    onClick={() => setActiveTab(TabId.PACKAGES)}
                    className="w-full mt-2 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl text-xs font-semibold tracking-wider text-center"
                  >
                    View Pricing Matrices &rarr;
                  </button>

                </div>
              </div>
            </div>

            {/* General FAQs Accordion Section */}
            <div className="pt-10 border-t border-slate-155">
              <h3 className="font-display text-2xl font-bold text-slate-900 text-center mb-8">Frequently Asked Questions</h3>
              <div className="max-w-4xl mx-auto space-y-3">
                {FAQS.map((faq, index) => {
                  const id = `faq-${index}`;
                  const isOpen = activeAccordion === id;
                  return (
                    <div key={index} className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50">
                      <button
                        onClick={() => toggleAccordion(id)}
                        className="w-full p-4 text-left flex justify-between items-center bg-white font-medium text-slate-850 text-xs sm:text-sm hover:bg-slate-50 transition-colors"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown className={`h-4 w-4 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isOpen && (
                        <div className="p-4 bg-slate-50/50 text-xs text-slate-550 border-t border-slate-100/70 leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* ================= LOCATIONS TAB CONTENT ================= */}
        {activeTab === TabId.LOCATIONS && (
          <div className="space-y-10">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-[10px] font-bold text-blue-600 bg-blue-100/55 px-2.5 py-1 rounded uppercase tracking-wider">
                Support Hub Locations
              </span>
              <h2 className="font-display text-3xl font-extrabold text-slate-900 tracking-tight mt-2.5">
                Support Desks & Dispatch Centers
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
                We operate secure local engineering hubs across Delhi, Noida & neighboring NCR areas. Select your hub for quick contact routing.
              </p>
            </div>

            {/* Grid display of active warehouses or support centers */}
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {SERVICE_LOCATIONS.map((loc, idx) => (
                <div key={idx} className="border border-slate-100 rounded-2xl p-6 bg-slate-50/50 shadow-sm flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-[10px] font-bold uppercase rounded">
                        {loc.type}
                      </span>
                      <MapPin className="h-5 w-5 text-blue-650 shrink-0" />
                    </div>

                    <h3 className="font-display font-bold text-lg text-slate-900">{loc.name}</h3>
                    
                    <div className="space-y-2.5 text-xs text-slate-655">
                      <p className="flex items-start gap-2 leading-relaxed">
                        <strong className="text-slate-800 w-16 shrink-0 font-medium">Address:</strong>
                        <span>{loc.address}</span>
                      </p>
                      <p className="flex items-baseline gap-2">
                        <strong className="text-slate-800 w-16 shrink-0 font-medium">Hotlines:</strong>
                        <span className="text-slate-900 font-mono font-bold">{loc.phone}</span>
                      </p>
                      <p className="flex items-baseline gap-2">
                        <strong className="text-slate-800 w-16 shrink-0 font-medium">Email:</strong>
                        <span className="text-blue-600 hover:underline">{loc.email}</span>
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100/80">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">In-Boundary Coverage Regions</span>
                      <p className="text-[11px] text-slate-550 leading-relaxed">{loc.coverage}</p>
                    </div>
                  </div>

                  <div className="pt-5 flex gap-2">
                    <a
                      href={`tel:${loc.phone.split('/')[0].trim()}`}
                      className="flex-1 py-2.5 px-3 bg-slate-900 text-center hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all"
                    >
                      Call Hub Desk
                    </a>
                    <button
                      onClick={() => handleSitemapNav(TabId.BOOKING)}
                      className="flex-1 py-2.5 px-3 border border-slate-200 text-center hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold transition-all"
                    >
                      Schedule Audit
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Regional Boundaries Warning */}
            <div className="p-4 bg-amber-50 border border-amber-100/80 rounded-xl max-w-4xl mx-auto flex gap-3.5">
              <Info className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-800 leading-relaxed">
                <strong>Important Notice on SLA Boundaries:</strong> On-Site emergency visits within 24 business hours are guaranteed inside municipal limits of Delhi (East, North, West, South) and Noida Proper. Outlying areas like Gurgaon suburbs, Faridabad, or Greater Noida are supported on best-effort travel or subject to specific transport surcharge rates (Rs. 350+). Learn more by submitting a booking request.
              </div>
            </div>

          </div>
        )}

        {/* ================= TERMS, PRIVACY & POLICY ACCORDION PAGES ================= */}
        {activeTab === TabId.POLICIES && (
          <div className="space-y-12 max-w-4xl mx-auto">
            
            <div className="text-center mb-8">
              <h2 className="font-display text-3xl font-extrabold text-slate-900 tracking-tight">Policies, Terms & Disclaimers</h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">Please review the official legal limits and sitemap layouts describing Compute India AMC contracts.</p>
            </div>

            <div className="space-y-5">
              
              {/* Terms and conditions */}
              <div className="border border-slate-100 rounded-2xl bg-slate-50/20 shadow-sm p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-blue-700 font-bold font-display text-sm">
                  <BookOpen className="h-4.5 w-4.5" />
                  <h4>Terms and Conditions</h4>
                </div>
                <div className="text-xs text-slate-600 space-y-2.5 leading-relaxed">
                  <p>
                    1. <strong>Contract Validity:</strong> An Annual Maintenance Contract (AMC) exists for exactly 1 calendar year commencing from the date of physical inspect registration and invoice billing clearances.
                  </p>
                  <p>
                    2. <strong>Backup Indemnification:</strong> Compute India engineers perform critical scans with high precision, but the final, legal custody of commercial database backups remains the customer’s responsibility. Customers must configure valid local backups before software reformats or hardware chip swaps.
                  </p>
                  <p>
                    3. <strong>Extra Site Trips:</strong> Post-contract complementary visits threshold, physical dispatches are charged flatly at Rs. 300 (Delhi) or Rs. 350 (Noida & NCR) per support trip.
                  </p>
                  <p>
                    4. <strong>Exclusions of Burn/Liquid Damages:</strong> Comprehensive AMC covers regular wear-and-tear chips, capacitors, RAM and hard drives. It strictly excludes severe power fluctuations, physical drop fracture damage, active liquid spilling damage, or fire burns.
                  </p>
                </div>
              </div>

              {/* Privacy Policy */}
              <div className="border border-slate-100 rounded-2xl bg-slate-50/20 shadow-sm p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-blue-700 font-bold font-display text-sm">
                  <ShieldCheck className="h-4.5 w-4.5" />
                  <h4>Privacy Policy</h4>
                </div>
                <div className="text-xs text-slate-600 space-y-2.5 leading-relaxed">
                  <p>
                    <strong>Data Encryption & File Auditing:</strong> During screen-share or remote telemetry optimization routines, our Level 2 technicians strictly process structural registry configurations only. Under no circumstances do our engineers copy, view, or transfer user files, documents, databases, or sensitive billing configurations.
                  </p>
                  <p>
                    <strong>Cookie & Form Persistence:</strong> Contact, quantities, and calculation estimates are compiled strictly inside your browser’s local React context state only. Compute India never sells or logs your corporate contact details to tracking third-parties.
                  </p>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="border border-slate-100 rounded-2xl bg-slate-50/20 shadow-sm p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-blue-700 font-bold font-display text-sm">
                  <Info className="h-4.5 w-4.5" />
                  <h4>SLA Disclaimer on Brands</h4>
                </div>
                <div className="text-xs text-slate-600 space-y-2.5 leading-relaxed">
                  <p>
                    Compute India is an independent Annual Maintenance Contract provider and vendor of general IT accessories. All brand symbols, registered names, and icons (such as Dell, HP, Lenovo, Windows, Cisco, Apple, Epson, Brother) are property of their respective trademark holders and are utilized for descriptive compatibility identification only. Support instance SLAs are governed exclusively by Compute India contracts.
                  </p>
                </div>
              </div>

              {/* Sitemap */}
              <div className="border border-slate-100 rounded-2xl bg-slate-50/20 shadow-sm p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-blue-700 font-bold font-display text-sm">
                  <Layers className="h-4.5 w-4.5" />
                  <h4>Site Map & Quick Portal Jump</h4>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 text-xs pt-2">
                  <button onClick={() => handleSitemapNav(TabId.HOME)} className="flex items-center gap-1.5 p-2 bg-white hover:bg-blue-50 border border-slate-150 rounded-lg text-slate-700 hover:text-blue-600 font-medium justify-start">
                    <span>🏠</span> Home Dashboard
                  </button>
                  <button onClick={() => handleSitemapNav(TabId.SERVICES)} className="flex items-center gap-1.5 p-2 bg-white hover:bg-blue-50 border border-slate-150 rounded-lg text-slate-700 hover:text-blue-600 font-medium justify-start">
                    <span>🛠️</span> Our AMC Services
                  </button>
                  <button onClick={() => handleSitemapNav(TabId.PACKAGES)} className="flex items-center gap-1.5 p-2 bg-white hover:bg-blue-50 border border-slate-150 rounded-lg text-slate-700 hover:text-blue-600 font-medium justify-start">
                    <span>📦</span> Business Packages Matrix
                  </button>
                  <button onClick={() => handleSitemapNav(TabId.CALCULATOR)} className="flex items-center gap-1.5 p-2 bg-white hover:bg-blue-50 border border-slate-150 rounded-lg text-slate-700 hover:text-blue-600 font-medium justify-start">
                    <span>🧮</span> Estimator Calculator
                  </button>
                  <button onClick={() => handleSitemapNav(TabId.BOOKING)} className="flex items-center gap-1.5 p-2 bg-white hover:bg-blue-50 border border-slate-150 rounded-lg text-slate-700 hover:text-blue-600 font-medium justify-start">
                    <span>🎫</span> Raise SLA Support Ticket
                  </button>
                  <button onClick={() => handleSitemapNav(TabId.LOCATIONS)} className="flex items-center gap-1.5 p-2 bg-white hover:bg-blue-50 border border-slate-150 rounded-lg text-slate-700 hover:text-blue-600 font-medium justify-start">
                    <span>📍</span> Service Hub Locations Map
                  </button>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
