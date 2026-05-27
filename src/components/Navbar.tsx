import React, { useState } from 'react';
import { TabId } from '../types';
import { Phone, ShieldCheck, Mail, MapPin, Menu, X, Activity } from 'lucide-react';

interface NavbarProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showCallWidget, setShowCallWidget] = useState(false);

  const navItems = [
    { label: 'Home', id: TabId.HOME },
    { label: 'Our Services', id: TabId.SERVICES },
    { label: 'AMC Packages', id: TabId.PACKAGES },
    { label: 'AMC Calculator', id: TabId.CALCULATOR },
    { label: 'Book Support / Ticket', id: TabId.BOOKING },
    { label: 'Locations', id: TabId.LOCATIONS },
    { label: 'About Us', id: TabId.ABOUT },
  ];

  const handleNavClick = (id: TabId) => {
    setActiveTab(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-100 shadow-sm font-sans">
      {/* Top micro-notification bar with Service numbers */}
      <div className="bg-slate-900 text-slate-300 py-2 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-blue-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              24/7 Remote Monitoring Active
            </span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="hidden md:inline">Delhi NCR SLA Maintenance Partner</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="mailto:support@computeindia.com" className="flex items-center gap-1 hover:text-white transition-colors">
              <Mail className="h-3 w-3" /> info@computeindia.com
            </a>
            <span className="text-slate-700">|</span>
            <a href="tel:+919999026236" className="flex items-center gap-1 text-emerald-400 font-semibold hover:text-emerald-300 transition-all">
              <Phone className="h-3.5 w-3.5 fill-emerald-500/20" /> Computer AMC Hotline: +91 99990-AMC365
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick(TabId.HOME)}>
            <div className="p-2.5 bg-blue-600 rounded-lg text-white shadow-md shadow-blue-500/25">
              <ShieldCheck className="h-6 w-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-display font-bold text-xl md:text-2xl text-slate-900 tracking-tight">COMPUTE</span>
                <span className="font-display font-medium text-xl md:text-2xl text-blue-600 tracking-tight">INDIA</span>
              </div>
              <p className="text-[9px] font-mono text-slate-400 tracking-widest uppercase -mt-1 md:-mt-0.5">IT AMC Specialists</p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  activeTab === item.id
                    ? 'text-blue-600 bg-blue-50/80 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Contact Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => handleNavClick(TabId.BOOKING)}
              className="px-4.5 py-2.5 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 active:scale-95 transition-all shadow-sm"
              id="header-booking-btn"
            >
              Raise Request
            </button>
            <button
              onClick={() => setShowCallWidget(!showCallWidget)}
              className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 rounded-lg hover:bg-blue-100/70 transition-all"
              id="header-hotline-btn"
            >
              <Phone className="h-4 w-4" />
              Quick Support
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => handleNavClick(TabId.BOOKING)}
              className="sm:hidden px-3 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-md"
            >
              Request
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-500 hover:text-slate-800 rounded-lg focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Call widget slider popover */}
      {showCallWidget && (
        <div className="absolute top-full right-4 mt-2 w-80 bg-white border border-slate-100 rounded-xl shadow-xl p-5 z-50 animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="flex justify-between items-start mb-3">
            <h4 className="font-display font-bold text-slate-800 text-sm">Computer AMC Services Number</h4>
            <button onClick={() => setShowCallWidget(false)} className="text-slate-400 hover:text-slate-600">
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="text-xs text-slate-500 mb-4 leading-relaxed">
            Call our central desk for on-site dispatches, billing queries, and instant remote software diagnostics.
          </p>
          <div className="space-y-2.5">
            <a
              href="tel:+919999026236"
              className="flex items-center gap-3 p-3 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 rounded-lg transition-all group"
            >
              <div className="p-2 bg-emerald-500 text-white rounded-md">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 block -mb-0.5">Delhi & Gurgaon</span>
                <span className="font-mono text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">+91 99990-26236</span>
              </div>
            </a>
            <a
              href="tel:+911204089300"
              className="flex items-center gap-3 p-3 bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded-lg transition-all group"
            >
              <div className="p-2 bg-blue-600 text-white rounded-md">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 block -mb-0.5">Noida & Ghaziabad Desk</span>
                <span className="font-mono text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">+91 120-4089300</span>
              </div>
            </a>
          </div>
        </div>
      )}

      {/* Mobile nav items */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white py-3 px-4 shadow-inner space-y-1 block">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left px-4 py-2.5 text-sm font-medium rounded-lg ${
                activeTab === item.id
                  ? 'text-blue-600 bg-blue-50 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2 p-2">
            <a
              href="tel:+919999026236"
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 text-white rounded-lg text-xs font-bold shadow-sm"
            >
              <Phone className="h-4 w-4" /> Call Hotline: +91 99990-AMC365
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
