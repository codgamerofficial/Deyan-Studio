'use client';

import { useState, useEffect } from 'react';
import { FileText, Download, CheckCircle2, AlertCircle, CreditCard, Layers, Clock } from 'lucide-react';
import { initialInvoices, Invoice, projects } from '@/lib/data';
import canvasConfetti from 'canvas-confetti';

export default function ClientDashboard() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const activeProject = projects[0]; // Jamshedpur Residential G+21 Complex

  useEffect(() => {
    // Load local invoices or set initials
    const saved = localStorage.getItem('deyan_invoices');
    if (saved) {
      setInvoices(JSON.parse(saved));
    } else {
      setInvoices(initialInvoices);
      localStorage.setItem('deyan_invoices', JSON.stringify(initialInvoices));
    }
  }, []);

  const handlePayInvoice = (id: string) => {
    const updated = invoices.map((inv) => {
      if (inv.id === id) {
        return { ...inv, status: 'paid' as const };
      }
      return inv;
    });
    setInvoices(updated);
    localStorage.setItem('deyan_invoices', JSON.stringify(updated));
    
    // Play celebratory confetti!
    canvasConfetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00c8ff', '#2e7dff', '#ffffff']
    });
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-12">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-8 relative z-10 border-b border-white/5 pb-6">
        <div className="space-y-1">
          <span className="text-[10px] tracking-[0.25em] text-accent-cyan uppercase font-semibold">Client Workspace</span>
          <h1 className="text-2xl md:text-3xl font-extrabold uppercase tracking-tight">Project Control Board</h1>
          <p className="text-xs text-white/50 font-light">Client: Tata Housing Corp | Representative: Alok Sen</p>
        </div>

        <div className="px-4 py-2.5 rounded-lg glass border border-accent-cyan/20 text-xs flex items-center gap-2">
          <Layers className="w-4 h-4 text-accent-cyan" />
          Active: <span className="font-bold text-white">{activeProject.title}</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10 items-start">
        
        {/* Left: Project Timeline and drawing updates (2/3 columns) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Milestone timeline */}
          <div className="glass p-8 rounded-2xl border border-white/5 space-y-6">
            <h3 className="text-base font-bold uppercase tracking-tight flex items-center gap-2">
              <Clock className="w-5 h-5 text-accent-cyan" />
              Construction Milestones
            </h3>
            
            <div className="space-y-6 relative border-l border-white/10 pl-6 ml-3">
              {activeProject.timeline.map((item, idx) => (
                <div key={idx} className="relative">
                  {/* Status Indicator circle */}
                  <div className={`absolute -left-[31px] w-4 h-4 rounded-full border-2 ${
                    item.status === 'completed' 
                      ? 'bg-accent-blue border-accent-blue' 
                      : item.status === 'current'
                      ? 'bg-accent-cyan border-accent-cyan animate-pulse shadow-[0_0_8px_rgba(0,200,255,0.4)]'
                      : 'bg-primary border-white/20'
                  }`} />
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div>
                      <h4 className={`font-semibold ${item.status === 'completed' ? 'text-white/55' : 'text-white'}`}>
                        {item.phase}
                      </h4>
                      <span className="text-[10px] text-white/40">{item.date}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider shrink-0 w-max ${
                      item.status === 'completed'
                        ? 'bg-white/5 text-white/50 border border-white/10'
                        : item.status === 'current'
                        ? 'bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/20'
                        : 'bg-primary text-white/35 border border-white/5'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Drawing releases */}
          <div className="glass p-8 rounded-2xl border border-white/5 space-y-6">
            <h3 className="text-base font-bold uppercase tracking-tight flex items-center gap-2">
              <Layers className="w-5 h-5 text-accent-cyan" />
              Released Design Sheets
            </h3>

            <div className="divide-y divide-white/5">
              {[
                { name: 'Foundation_Layout_REV3.dwg', size: '14.2 MB', date: '2026-06-12', sheet: 'S-01' },
                { name: 'Column_ShearWall_Detailing_IS13920.pdf', size: '8.4 MB', date: '2026-06-25', sheet: 'S-02' },
                { name: 'Slab_Tendon_Layout_G10.dwg', size: '18.1 MB', date: '2026-07-02', sheet: 'S-03' }
              ].map((doc, idx) => (
                <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <h4 className="font-semibold text-white hover:text-accent-cyan transition-colors cursor-pointer">
                      {doc.name}
                    </h4>
                    <div className="flex items-center gap-3 text-[10px] text-white/40">
                      <span>Sheet: {doc.sheet}</span>
                      <span>•</span>
                      <span>Size: {doc.size}</span>
                      <span>•</span>
                      <span>Released: {doc.date}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => alert(`Downloading drawing: ${doc.name}`)}
                    className="p-2 bg-white/5 hover:bg-accent-cyan hover:text-primary rounded border border-white/10 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Invoices / Account balances (1/3 column) */}
        <div className="space-y-8">
          <div className="glass-premium p-8 rounded-2xl border border-white/10 space-y-6">
            <div className="flex items-center gap-2.5 text-accent-cyan border-b border-white/5 pb-3">
              <FileText className="w-5 h-5" />
              <h3 className="text-sm uppercase tracking-widest text-white font-bold">Outstanding Invoices</h3>
            </div>

            <div className="space-y-4">
              {invoices.map((inv) => (
                <div key={inv.id} className="p-4 rounded-xl bg-primary/40 border border-white/5 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-white/55">{inv.id}</span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                      inv.status === 'paid'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : inv.status === 'overdue'
                        ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {inv.status}
                    </span>
                  </div>

                  <div className="flex justify-between items-baseline">
                    <span className="text-xs text-white/70 font-light">{inv.project}</span>
                    <span className="text-base font-bold font-mono text-white">{inv.amount}</span>
                  </div>

                  <div className="text-[10px] text-white/40 flex justify-between border-t border-white/5 pt-2">
                    <span>Issued: {inv.date}</span>
                    <span>Due: {inv.dueDate}</span>
                  </div>

                  {inv.status !== 'paid' && (
                    <button
                      onClick={() => handlePayInvoice(inv.id)}
                      className="w-full flex items-center justify-center gap-2 py-2 bg-accent-cyan hover:bg-white text-primary rounded font-bold text-xs uppercase tracking-widest transition-colors mt-2"
                    >
                      <CreditCard className="w-4 h-4" />
                      Approve & Pay
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
