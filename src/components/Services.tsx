import React, { useState } from 'react';
import { TabId } from '../types';
import { 
  Laptop, 
  Server, 
  Printer, 
  Wrench, 
  Wifi, 
  HelpCircle, 
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  Activity,
  UserCheck
} from 'lucide-react';

interface ServicesProps {
  setActiveTab: (tab: TabId) => void;
  setPreselectedPackage: (pkgId: string) => void;
}

export default function Services({ setActiveTab, setPreselectedPackage }: ServicesProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const services = [
    {
      title: 'Business Computer AMC',
      description: 'Comprehensive IT upkeep contracts ensuring extreme speed, security, and hardware uptime for local corporate environments, shops, or startups.',
      icon: <Server className="h-6 w-6" />,
      tag: 'Corporate SLA Choice',
      bullets: [
        'Supports Desktops, Laptops, Printers, AIOs and local work servers',
        'Unlimited, rapid screen-share remote software diagnostic assistance',
        'Dedicated SLA Manager allocated for dispatch & routine accounts coordination',
        'Basic local network configurations coverage included (Wired & Wi-Fi routers)',
        'Monthly complimentary physical preventative diagnostic check-visit'
      ],
      cta: 'Calculate Business Premium',
      linkId: 'delhi-corp',
      routeId: TabId.CALCULATOR
    },
    {
      title: 'On-Remote Support Service',
      description: 'On-demand screen share troubleshoot for immediate software breakdowns. Ideal for instant malware isolation, program crashes, or OS upgrades.',
      icon: <Laptop className="h-6 w-6" />,
      tag: 'Instant 45-Min Resolution',
      bullets: [
        'Secured, encrypted remote console execution session',
        'Perfect diagnosis for virus cleans, slow browsers, or driver failouts',
        'Includes up to 3 software issues troubleshooting limit per machine instance',
        'Highly economical single-instance pricing (Rs. 600 per computer support)',
        'Fully backed by a comprehensive 1-Week SLA support guarantee and warranty'
      ],
      cta: 'Try Remote Demonstration',
      linkId: 'quick-fix',
      routeId: TabId.BOOKING
    },
    {
      title: 'Home Computer AMC',
      description: 'Keep study notebooks, remote workstations, and family PCs fast. Safe browsing guard configuration, child protection DNS, and local peripheral tune-ups.',
      icon: <Laptop className="h-6 w-6 stroke-[2.2]" />,
      tag: 'Best for Work-from-Home',
      bullets: [
        'Ideal for remote students, freelancers, and single-user systems',
        'Protects against surprise ad-hoc technician calls that cost a fortune',
        'Anti-malware, firewall checks, and periodic OS driver registry sweep',
        'Optimizes home Wi-Fi signal routing and local smart printer setup',
        'Up to 3 complimentary visits included inside annual tenure'
      ],
      cta: 'Book Support Window',
      linkId: 'quick-fix',
      routeId: TabId.BOOKING
    }
  ];

  const handleServiceAction = (service: typeof services[0]) => {
    setPreselectedPackage(service.linkId);
    setActiveTab(service.routeId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[10px] font-bold text-blue-600 bg-blue-100/55 px-2.5 py-1 rounded-full uppercase tracking-wider">
            Compute India Scope Matrix
          </span>
          <h2 className="font-display text-3xl font-extrabold text-slate-900 tracking-tight mt-3">
            Preventative Support Designed to Safeguard Vital Data
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2.5 leading-relaxed">
            Without reliable maintenance contracts, computer system breakdowns can cause critical downtime. Explore our distinct AMC services.
          </p>
        </div>

        {/* Dynamic Service Grid Cards */}
        <div className="grid lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {services.map((ser, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className="bg-white border border-slate-100 rounded-2xl p-6.5 shadow-sm transition-all flex flex-col justify-between hover:-translate-y-1 hover:shadow-md"
            >
              <div className="space-y-6">
                
                {/* Meta Header */}
                <div className="flex justify-between items-center">
                  <div className={`p-3 rounded-lg text-white ${
                    index === 0 ? 'bg-blue-650' : index === 1 ? 'bg-slate-900' : 'bg-emerald-600'
                  }`}>
                    {ser.icon}
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                    index === 0 
                      ? 'bg-blue-50 text-blue-700' 
                      : index === 1 
                      ? 'bg-slate-100 text-slate-700' 
                      : 'bg-emerald-50 text-emerald-700'
                  }`}>
                    {ser.tag}
                  </span>
                </div>

                {/* Info Text */}
                <div className="space-y-2">
                  <h3 className="font-display font-black text-lg text-slate-900">{ser.title}</h3>
                  <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">{ser.description}</p>
                </div>

                {/* Core Items Bullets list */}
                <div className="border-t border-slate-50 pt-4">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-3.5">
                    What we accomplish in this service:
                  </span>
                  <ul className="space-y-3">
                    {ser.bullets.map((bull, bIdx) => (
                      <li key={bIdx} className="flex gap-2.5 text-xs text-slate-650 leading-relaxed">
                        <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{bull}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Dynamic Action triggers */}
              <div className="pt-8 mt-auto border-t border-slate-50">
                <button
                  onClick={() => handleServiceAction(ser)}
                  className={`w-full py-3 text-xs font-bold rounded-xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 ${
                    index === 0 
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/10' 
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  {ser.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* SLA and Brand Trust parameters */}
        <div className="mt-14 max-w-5xl mx-auto grid sm:grid-cols-3 gap-6.5 text-center">
          
          <div className="p-4 bg-white border border-slate-100/80 rounded-2xl">
            <div className="p-2 bg-blue-50 rounded-lg w-fit text-blue-600 mx-auto mb-2.5">
              <UserCheck className="h-5 w-5" />
            </div>
            <h4 className="font-display font-bold text-xs text-slate-900 uppercase tracking-wide">Pre-Vetted Technicians</h4>
            <p className="text-[11px] text-slate-450 mt-1 leading-relaxed">Every engineer under our corporate roster is fully checked and background audited for security assurance.</p>
          </div>

          <div className="p-4 bg-white border border-slate-100/80 rounded-2xl">
            <div className="p-2 bg-blue-50 rounded-lg w-fit text-blue-600 mx-auto mb-2.5">
              <Activity className="h-5 w-5" />
            </div>
            <h4 className="font-display font-bold text-xs text-slate-900 uppercase tracking-wide">Telemetry Optimization Tools</h4>
            <p className="text-[11px] text-slate-450 mt-1 leading-relaxed">We employ localized hardware optimization tools to clean registry congestion without affecting privacy.</p>
          </div>

          <div className="p-4 bg-white border border-slate-100/80 rounded-2xl">
            <div className="p-2 bg-blue-50 rounded-lg w-fit text-blue-600 mx-auto mb-2.5">
              <Laptop className="h-5 w-5" />
            </div>
            <h4 className="font-display font-bold text-xs text-slate-900 uppercase tracking-wide">Up to 3-Year Extended Warranty</h4>
            <p className="text-[11px] text-slate-450 mt-1 leading-relaxed">We establish spare parts support warranty with high SLA integrity, ensuring peace of mind.</p>
          </div>

        </div>

      </div>
    </section>
  );
}
