import React from 'react';
import { TabId } from '../types';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, ShieldCheck } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: TabId) => void;
  setPreselectedPackage: (pkgId: string) => void;
}

export default function Footer({ setActiveTab, setPreselectedPackage }: FooterProps) {
  
  const handleNav = (tabId: TabId, packagePref?: string) => {
    setActiveTab(tabId);
    if (packagePref) {
      setPreselectedPackage(packagePref);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 font-sans border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 border-b border-slate-900 pb-12">
          
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5 cursor-pointer text-white" onClick={() => handleNav(TabId.HOME)}>
              <div className="p-2 bg-blue-600 rounded-lg text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-display font-bold text-lg tracking-tight">COMPUTE</span>
                <span className="font-display font-medium text-lg text-blue-500 tracking-tight">INDIA</span>
              </div>
            </div>
            
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Compute India is your single trusted Annual Maintenance Contract SLA partner across Delhi, Noida, Gurgaon, and neighboring North West & East sectors. Eliminating massive computer repair invoices.
            </p>

            <div className="space-y-2 text-xs">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-500" />
                <span className="font-mono text-slate-300 font-semibold">+91 99990-26236 (Home AMC Support)</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-400" />
                <span className="font-mono text-slate-300 font-semibold">+91 120-4089300 (Noida / NCR Hub)</span>
              </p>
            </div>
          </div>

          {/* Column 2: Company */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-4">Company</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => handleNav(TabId.HOME)} className="hover:text-white transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNav(TabId.ABOUT)} className="hover:text-white transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNav(TabId.SERVICES, 'delhi-corp')} className="hover:text-white transition-colors">
                  Amc For Computer/laptop
                </button>
              </li>
              <li>
                <button onClick={() => handleNav(TabId.LOCATIONS)} className="hover:text-white transition-colors">
                  Contact us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Information */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-4">Information</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => handleNav(TabId.POLICIES)} className="hover:text-white transition-colors">
                  Terms and Conditions
                </button>
              </li>
              <li>
                <button onClick={() => handleNav(TabId.POLICIES)} className="hover:text-white transition-colors">
                  Privacy policy
                </button>
              </li>
              <li>
                <button onClick={() => handleNav(TabId.POLICIES)} className="hover:text-white transition-colors">
                  Disclaimer
                </button>
              </li>
              <li>
                <button onClick={() => handleNav(TabId.POLICIES)} className="hover:text-white transition-colors">
                  Site map
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Service */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-4">Service</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => handleNav(TabId.SERVICES, 'quick-fix')} className="hover:text-white transition-colors">
                  On Remote Support Service
                </button>
              </li>
              <li>
                <button onClick={() => handleNav(TabId.SERVICES, 'quick-fix')} className="hover:text-white transition-colors">
                  Home Computer Amc
                </button>
              </li>
              <li>
                <button onClick={() => handleNav(TabId.SERVICES, 'delhi-corp')} className="hover:text-white transition-colors">
                  Business Computer Amc
                </button>
              </li>
              <li>
                <button onClick={() => handleNav(TabId.LOCATIONS)} className="hover:text-white transition-colors">
                  Location
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower row: Copyright and Socials */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-500">
          <div>
            <p className="text-center md:text-left">
              Copyright © Computer AMC 365 2023. All rights reserved.
            </p>
            <p className="text-center md:text-left mt-0.5 text-[10px] text-slate-605">
              Developed by: <strong className="text-slate-400 font-medium">Asistech</strong> | Powered by Compute India Solutions.
            </p>
          </div>

          {/* Socials icons */}
          <div className="flex gap-4.5">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="p-2.5 bg-slate-900 hover:bg-blue-600 hover:text-white text-slate-400 rounded-full transition-all"
              aria-label="Facebook Link"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="p-2.5 bg-slate-900 hover:bg-blue-400 hover:text-white text-slate-400 rounded-full transition-all"
              aria-label="Twitter Link"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="p-2.5 bg-slate-900 hover:bg-blue-700 hover:text-white text-slate-400 rounded-full transition-all"
              aria-label="LinkedIn Link"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
