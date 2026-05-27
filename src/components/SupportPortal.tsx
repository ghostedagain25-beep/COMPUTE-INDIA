import React, { useState, useEffect } from 'react';
import { SupportTicket, TicketStatus, RemoteLog, TabId } from '../types';
import { 
  Laptop, 
  Terminal, 
  Wrench, 
  CheckCircle, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Play, 
  AlertCircle, 
  RefreshCw, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

interface SupportPortalProps {
  preselectedPackage: string;
  calculationDetails: string;
}

export default function SupportPortal({ preselectedPackage, calculationDetails }: SupportPortalProps) {
  // Support ticket form states
  const [clientName, setClientName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('Delhi East');
  const [deviceType, setDeviceType] = useState<'Desktop' | 'Laptop' | 'All-in-One (AIO)' | 'Printer' | 'Server' | 'Network Router'>('Desktop');
  const [issueType, setIssueType] = useState('Software Bug / Slow Performance');
  const [description, setDescription] = useState(preselectedPackage ? `Interested in contract tier: ${preselectedPackage.toUpperCase()}` : calculationDetails || '');
  
  // Outstanding tickets and database states
  const [activeTicket, setActiveTicket] = useState<SupportTicket | null>(null);
  const [ticketTimelineStep, setTicketTimelineStep] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ticketHistory, setTicketHistory] = useState<SupportTicket[]>([]);

  // DB Sync Functions
  const fetchTickets = async () => {
    try {
      const res = await fetch("/api/tickets");
      if (res.ok) {
        const data = await res.json();
        setTicketHistory(data);
      }
    } catch (err) {
      console.error("Failed to load historical tickets:", err);
    }
  };

  const updateTicketOnServer = async (ticket: SupportTicket) => {
    try {
      await fetch(`/api/tickets/${ticket.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: ticket.status,
          assignedEngineer: ticket.assignedEngineer,
          estimatedArrival: ticket.estimatedArrival
        }),
      });
      fetchTickets();
    } catch (err) {
      console.error("Failed to update ticket status on Supabase server:", err);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // Sync description if calculation or pre-select changes
  useEffect(() => {
    if (preselectedPackage) {
      setDescription(`Interested in Contract Tier: ${preselectedPackage.toUpperCase()} for my devices.`);
    } else if (calculationDetails) {
      setDescription(`Interested in calculated estimate:\n${calculationDetails}`);
    }
  }, [preselectedPackage, calculationDetails]);

  // Support ticket progress loop synchronized to database
  useEffect(() => {
    if (!activeTicket) return;

    const timer1 = setTimeout(() => {
      setActiveTicket(prev => {
        if (!prev) return null;
        const updated: SupportTicket = { ...prev, status: 'assigned', assignedEngineer: 'Vikram Singh (IT Level 2 Spec)' };
        updateTicketOnServer(updated);
        return updated;
      });
      setTicketTimelineStep(1);
    }, 4000);

    const timer2 = setTimeout(() => {
      setActiveTicket(prev => {
        if (!prev) return null;
        const updated: SupportTicket = { ...prev, status: 'transit', estimatedArrival: '18 minutes via Noida Expressway' };
        updateTicketOnServer(updated);
        return updated;
      });
      setTicketTimelineStep(2);
    }, 10000);

    const timer3 = setTimeout(() => {
      setActiveTicket(prev => {
        if (!prev) return null;
        const updated: SupportTicket = { ...prev, status: 'active' };
        updateTicketOnServer(updated);
        return updated;
      });
      setTicketTimelineStep(3);
    }, 18000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [activeTicket?.id]);

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !phone || !email) {
      alert('Please fill out Name, Phone, and Email to file your support ticket.');
      return;
    }

    setIsSubmitting(true);
    
    const generatedId = `CI-${Math.floor(100000 + Math.random() * 900000)}`;
    const newTicket: SupportTicket = {
      id: generatedId,
      clientName,
      companyName,
      phone,
      email,
      location,
      deviceType,
      issueType,
      description,
      createdAt: new Date().toLocaleTimeString(),
      status: 'raised'
    };

    fetch("/api/tickets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTicket)
    })
      .then(() => {
        setActiveTicket(newTicket);
        setTicketTimelineStep(0);
        setIsSubmitting(false);
        fetchTickets();
      })
      .catch((err) => {
        console.warn("Failed posting to Supabase API, falling back locally:", err);
        setActiveTicket(newTicket);
        setTicketTimelineStep(0);
        setIsSubmitting(false);
      });
  };

  // On-Remote Simulator states
  const [simActive, setSimActive] = useState(false);
  const [simlogs, setSimlogs] = useState<RemoteLog[]>([]);
  const [simProgress, setSimProgress] = useState(0);
  const [currentStepName, setCurrentStepName] = useState('');

  const runRemoteSimulation = () => {
    if (simActive) return;
    setSimActive(true);
    setSimlogs([]);
    setSimProgress(0);

    const steps = [
      { msg: 'Initiating Secure RSA 2048 Encrypted Remote Bridge connection...', p: 10, name: 'Handshaking...' },
      { msg: 'Connecting. Host Node validated [COMPUTE-INDIA-DESK109]', p: 20, name: 'Connecting...' },
      { msg: 'Analyzing OS registry entries and memory stack parameters', p: 35, name: 'Registry scan...' },
      { msg: 'Warning: 2 redundant registry fragments and outdated DLL references detected', p: 45, name: 'Identifying software bugs...' },
      { msg: 'Running background optimization tasks to free RAM buffers', p: 60, name: 'Memory clearing...' },
      { msg: 'Cleaning redundant browser service locks and system clutter', p: 80, name: 'Disk optimizer...' },
      { msg: 'Optimizing CPU cooling-throttling registry cycles', p: 90, name: 'CPU adjustment...' },
      { msg: 'Complete! Diagnostics finalized. Resolved 3 primary SW issues perfectly.', p: 100, name: 'Finished!' }
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        const type: 'info' | 'success' | 'warning' = 
          step.msg.includes('Warning') ? 'warning' :
          step.msg.includes('Complete') ? 'success' : 'info';
          
        setSimlogs(prev => [...prev, {
          timestamp: new Date().toLocaleTimeString(),
          message: step.msg,
          type
        }]);
        setSimProgress(step.p);
        setCurrentStepName(step.name);

        if (idx === steps.length - 1) {
          setSimActive(false);
        }
      }, (idx + 1) * 2200);
    });
  };

  return (
    <section className="py-16 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Info */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-display text-3xl font-extrabold text-slate-900 tracking-tight">
            Support Desk & Remote Demonstration Portal
          </h2>
          <p className="text-sm text-slate-500 mt-2.5 leading-relaxed">
            Submit a real-time ticket or evaluate an instant remote hardware tuning session. Live technicians are dispatchable in Delhi and Noida.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Support Ticket Section (7 Columns) */}
          <div className="lg:col-span-7 space-y-8">
            
            {!activeTicket ? (
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 bg-blue-600 text-white rounded-lg">
                    <Wrench className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-slate-900">File Support Ticket</h3>
                    <p className="text-[11px] text-slate-400">Response time and billing follow AMC parameters automatically.</p>
                  </div>
                </div>

                <form onSubmit={handleSubmitTicket} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="e.g. Ramesh Kumar"
                        className="w-full text-xs p-3 border border-slate-200 rounded-xl bg-white focus:border-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">Company Name</label>
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Tech Solutions Pvt Ltd"
                        className="w-full text-xs p-3 border border-slate-200 rounded-xl bg-white focus:border-blue-500 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +91 99990-XXXXX"
                        className="w-full text-xs p-3 border border-slate-200 rounded-xl bg-white focus:border-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. ramesh@company.com"
                        className="w-full text-xs p-3 border border-slate-200 rounded-xl bg-white focus:border-blue-500 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">Primary Region</label>
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full text-xs p-3 border border-slate-200 bg-white rounded-xl focus:border-blue-500 outline-none"
                      >
                        <option value="Delhi East">Delhi East</option>
                        <option value="Delhi North West">Delhi North West</option>
                        <option value="Noida Hub">Noida</option>
                        <option value="Gurgaon">Gurgaon / NCR</option>
                        <option value="Ghaziabad">Ghaziabad / NCR</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">Device Category</label>
                      <select
                        value={deviceType}
                        onChange={(e) => setDeviceType(e.target.value as any)}
                        className="w-full text-xs p-3 border border-slate-200 bg-white rounded-xl focus:border-blue-500 outline-none"
                      >
                        <option value="Desktop">Desktop PC</option>
                        <option value="Laptop">Laptop / Notebook</option>
                        <option value="All-in-One (AIO)">AIO System</option>
                        <option value="Printer">Printer / Scanner</option>
                        <option value="Server">Database Server</option>
                        <option value="Network Router">Network Router</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">Core Issue</label>
                      <select
                        value={issueType}
                        onChange={(e) => setIssueType(e.target.value)}
                        className="w-full text-xs p-3 border border-slate-200 bg-white rounded-xl focus:border-blue-500 outline-none"
                      >
                        <option value="Software Bug / Slow Performance">Software Glitch / Slow PC</option>
                        <option value="Hardware Swap / Broken screen">Hardware Swap</option>
                        <option value="LAN Wifi disconnection">LAN & Wifi Issue</option>
                        <option value="Server Fallout">Server Config / Audit</option>
                        <option value="Complementary Routine AMC Visit">Routine preventative visit</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">Detailed Description</label>
                    <textarea
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Please details how we can support you. Include model names if applicable."
                      className="w-full text-xs p-3 border border-slate-200 rounded-xl bg-white focus:border-blue-500 outline-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        Generating SLA Support Ticket...
                      </>
                    ) : (
                      <>
                        File SLA Ticket & Request Dispatch
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            ) : (
              /* LIVE RESPONSE TRACKER DISPLAY */
              <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-6 md:p-8 space-y-6">
                
                {/* Header info */}
                <div className="flex justify-between items-center pb-5 border-b border-slate-800">
                  <div>
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block mb-0.5">SLA Dispatch Initiated</span>
                    <h3 className="font-display font-medium text-lg">Ticket ID: <span className="font-mono font-bold text-blue-400">{activeTicket.id}</span></h3>
                  </div>
                  <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 py-1.5 px-3 rounded-full text-[10px] font-mono text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                    Live Track Active
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  Excellent, Ramesh! Your support request for device category <strong className="text-white">{activeTicket.deviceType}</strong> has been logged inside our Central dispatch registry database. Below is the automated state tracker.
                </p>

                {/* Vertical SLA Steps Progress Layout */}
                <div className="relative border-l border-slate-800 pl-6 space-y-6 ml-3 py-1">
                  
                  {/* Step 1 */}
                  <div className="relative">
                    <span className={`absolute -left-[31px] top-0 h-4 w-4 rounded-full border-4 border-slate-900 flex items-center justify-center ${
                      ticketTimelineStep >= 0 ? 'bg-blue-500 ring-2 ring-blue-500/20' : 'bg-slate-800'
                    }`}></span>
                    <div className="text-xs">
                      <h4 className="font-bold text-slate-200">Ticket Raised inside SLA Registry</h4>
                      <p className="text-slate-400 text-[11px] mt-0.5">Completed at {activeTicket.createdAt}. Problem classified: {activeTicket.issueType}</p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="relative">
                    <span className={`absolute -left-[31px] top-0 h-4 w-4 rounded-full border-4 border-slate-900 flex items-center justify-center ${
                      ticketTimelineStep >= 1 ? 'bg-blue-500 ring-2 ring-blue-500/20' : 'bg-slate-800'
                    }`}></span>
                    <div className="text-xs">
                      <h4 className="font-bold text-slate-200">Dedicated Support Engineer Assigned</h4>
                      {ticketTimelineStep >= 1 ? (
                        <p className="text-blue-400 font-medium text-[11px] mt-0.5">
                          Professional <strong>{activeTicket.assignedEngineer}</strong> assigned to your node contract. Mobilizing files.
                        </p>
                      ) : (
                        <p className="text-slate-500 text-[11px] mt-0.5">Assigning engineer (Matches Delhi/Noida hub distance rules)...</p>
                      )}
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="relative">
                    <span className={`absolute -left-[31px] top-0 h-4 w-4 rounded-full border-4 border-slate-900 flex items-center justify-center ${
                      ticketTimelineStep >= 2 ? 'bg-blue-500 ring-2 ring-blue-500/20' : 'bg-slate-800'
                    }`}></span>
                    <div className="text-xs">
                      <h4 className="font-bold text-slate-200">Engineer on Transit / Establishing remote pipe</h4>
                      {ticketTimelineStep >= 2 ? (
                        <div>
                          <p className="text-amber-400 text-[11px] mt-0.5">
                            Transit alert: <strong>{activeTicket.estimatedArrival}</strong>. Commuting under emergency protocol.
                          </p>
                          <p className="text-[10px] text-slate-500 font-mono mt-1">Engineer GPS Ref: S2-DIST-DELHI-E</p>
                        </div>
                      ) : (
                        <p className="text-slate-500 text-[11px] mt-0.5">Calculating transport route / Establishing remote debug credentials...</p>
                      )}
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="relative">
                    <span className={`absolute -left-[31px] top-0 h-4 w-4 rounded-full border-4 border-slate-900 flex items-center justify-center ${
                      ticketTimelineStep >= 3 ? 'bg-emerald-500 ring-2 ring-emerald-500/20' : 'bg-slate-800'
                    }`}></span>
                    <div className="text-xs">
                      <h4 className="font-bold text-slate-200">On-Site/Remote Repair Session Active</h4>
                      {ticketTimelineStep >= 3 ? (
                        <p className="text-emerald-400 font-semibold text-[11px] mt-0.5">
                          Audit in progress! System performance logs are actively analysed. 7-day instance support metrics loaded.
                        </p>
                      ) : (
                        <p className="text-slate-500 text-[11px] mt-0.5">Awaiting active node hardware session...</p>
                      )}
                    </div>
                  </div>

                </div>

                {/* Reset Trigger */}
                <div className="pt-4 border-t border-slate-850 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">SLA Support Hotline</span>
                    <span className="text-xs font-mono font-bold text-slate-200">+91 99990-26236</span>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTicket(null);
                      setTicketTimelineStep(0);
                    }}
                    className="py-2 px-3.5 bg-slate-800 hover:bg-slate-750 text-slate-300 font-bold rounded-lg text-[11px]"
                  >
                    File Another Support Incident
                  </button>
                </div>

              </div>
            )}
          </div>

          {/* On-Remote Support Demonstration Simulator (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 text-white rounded-2xl p-5 md:p-6 border border-slate-800 relative overflow-hidden font-mono shadow-md">
              
              <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4.5 w-4.5 text-blue-400" />
                  <span className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">Remote Connect Console</span>
                </div>
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
              </div>

              <p className="text-[11px] text-slate-300 font-sans tracking-normal leading-relaxed mb-4 font-normal">
                Our core AMC service specializes in <strong>Unlimited Secure remote assistance</strong>. Click below to simulate an active remote service tune-up of 3 software issues on your device.
              </p>

              {/* Console logs box */}
              <div className="bg-black/90 rounded-xl p-3.5 h-64 overflow-y-auto border border-slate-850/60 font-mono text-[10px] leading-relaxed space-y-2 select-none">
                {simlogs.length === 0 ? (
                  <div className="text-slate-600 italic flex flex-col items-center justify-center h-full gap-2 text-center text-xs font-sans">
                    <Laptop className="h-8 w-8 text-slate-600 animate-bounce" />
                    <span>Awaiting guest simulator connection...</span>
                  </div>
                ) : (
                  simlogs.map((log, index) => (
                    <div key={index} className={`border-b border-slate-950/20 pb-1.5 last:border-0`}>
                      <span className="text-slate-500">[{log.timestamp}]</span>{' '}
                      <span className={
                        log.type === 'success' ? 'text-emerald-400' :
                        log.type === 'warning' ? 'text-amber-400' : 'text-slate-300'
                      }>
                        {log.message}
                      </span>
                    </div>
                  ))
                )}
              </div>

              {/* Progress Slider */}
              {simlogs.length > 0 && (
                <div className="mt-4 space-y-1.5">
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Task: <strong>{currentStepName}</strong></span>
                    <span>{simProgress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${simProgress}%` }}></div>
                  </div>
                </div>
              )}

              {/* Simulated Controls */}
              <button
                onClick={runRemoteSimulation}
                disabled={simActive}
                className="w-full mt-4 py-3 bg-slate-800 hover:bg-slate-750 disabled:bg-slate-850 border border-slate-700/50 rounded-xl text-slate-200 text-xs font-bold transition-all flex items-center justify-center gap-2 font-sans shrink-0 cursor-pointer"
              >
                {simActive ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin text-blue-400" />
                    Support Session in Progress...
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-emerald-400 fill-emerald-400/20" />
                    Run Sample On-Remote Optimize (Free)
                  </>
                )}
              </button>

              <div className="mt-4 bg-blue-950/20 border border-blue-900/30 rounded-lg p-3 text-[10px] text-slate-400 font-sans leading-normal leading-relaxed-custom flex gap-2">
                <AlertCircle className="h-4.5 w-4.5 text-blue-400 shrink-0 mt-0.5" />
                <span>
                  Our <strong>Quick Fix Plan</strong> resolves up to 3 major SW errors on matching support systems. Every remote interaction includes a comprehensive <strong>1-week warranty</strong>!
                </span>
              </div>

            </div>

            {/* Quick stats panel */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center">
                <span className="text-2xl font-black text-blue-600 block">&lt; 45m</span>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Remote Connection SLA</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center">
                <span className="text-2xl font-black text-blue-600 block">7 Days</span>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Incident Warranty</span>
              </div>
            </div>

          </div>

        </div>

        {/* Supabase Tickets Database Live View */}
        <div className="mt-16 bg-slate-50 border border-slate-200/60 rounded-3xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
                <span className="text-[10px] font-bold text-blue-700 tracking-wider uppercase">Live Database Connection</span>
              </div>
              <h3 className="font-display font-black text-xl text-slate-900">Supabase Persistent Incident History</h3>
              <p className="text-xs text-slate-500 mt-1">
                Connected reference: <code className="bg-slate-200/60 px-1 py-0.5 rounded text-blue-700 font-mono text-[10px]">ljgornqfbqtpvjmzeera</code>. Active SLA dispatches saved securely in Supabase.
              </p>
            </div>
            <button
              onClick={fetchTickets}
              className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-705 transition-all flex items-center gap-1.5 self-start md:self-auto cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Sync Database
            </button>
          </div>

          {ticketHistory.length === 0 ? (
            <div className="text-center py-10 bg-white border border-dashed border-slate-200 rounded-2xl">
              <ShieldAlert className="h-8 w-8 text-slate-400 mx-auto mb-2" />
              <p className="text-xs text-slate-500">No support incidents recorded yet inside Supabase.</p>
              <p className="text-[10px] text-slate-400 mt-1">Submit the SLA support ticket form above to record your first incident.</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-400 font-bold border-b border-slate-200 uppercase tracking-wider text-[9px]">
                    <th className="p-4">Ticket ID</th>
                    <th className="p-4">Client / Company</th>
                    <th className="p-4">Region & Category</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Assigned Engineer</th>
                    <th className="p-4">Logged Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ticketHistory.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50 transition-all">
                      <td className="p-4 font-mono font-bold text-blue-600">{t.id}</td>
                      <td className="p-4">
                        <div className="font-semibold text-slate-900">{t.clientName}</div>
                        <div className="text-[10px] text-slate-400">{t.companyName || "Individual Callout"}</div>
                      </td>
                      <td className="p-4">
                        <div className="text-slate-700">{t.location}</div>
                        <div className="text-[10px] text-blue-600 font-semibold">{t.deviceType}</div>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                          t.status === 'resolved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          t.status === 'active' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                          t.status === 'transit' ? 'bg-sky-50 text-sky-700 border border-sky-200' :
                          t.status === 'assigned' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                          'bg-slate-100 text-slate-600 border border-slate-300'
                        }`}>
                          {t.status}
                        </span>
                      </td>
                      <td className="p-4">
                        {t.assignedEngineer ? (
                          <div className="text-slate-800">
                            <span className="font-medium">{t.assignedEngineer}</span>
                            {t.estimatedArrival && <div className="text-[10px] text-amber-600 italic mt-0.5">{t.estimatedArrival}</div>}
                          </div>
                        ) : (
                          <span className="text-slate-400 italic">Finding Engineer...</span>
                        )}
                      </td>
                      <td className="p-4 text-slate-500 font-mono text-[11px]">{t.createdAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
