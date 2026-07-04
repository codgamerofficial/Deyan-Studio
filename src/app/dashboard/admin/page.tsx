'use client';

import { useState, useEffect } from 'react';
import { initialLeads, Lead, initialInvoices, Invoice } from '@/lib/data';
import { BarChart, CheckSquare, ShieldCheck, Mail, RefreshCw, Trash2, Cpu, Settings } from 'lucide-react';

interface SiteLog {
  id: string;
  project: string;
  slumpTest: string;
  steelCheck: string;
  notes: string;
  date: string;
  logger: string;
}

export default function AdminDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [siteLogs, setSiteLogs] = useState<SiteLog[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  
  // SEO editor state
  const [seoTitle, setSeoTitle] = useState('Deyan Studio | Premium Structural Engineering');
  const [seoDesc, setSeoDesc] = useState('Deyan Studio Pvt. Ltd. is an elite engineering consultancy.');
  const [seoSuccess, setSeoSuccess] = useState(false);

  useEffect(() => {
    // Load Leads
    const savedLeads = localStorage.getItem('deyan_leads');
    if (savedLeads) {
      setLeads(JSON.parse(savedLeads));
    } else {
      setLeads(initialLeads);
      localStorage.setItem('deyan_leads', JSON.stringify(initialLeads));
    }

    // Load Site Logs submitted by employees
    const savedLogs = localStorage.getItem('deyan_site_logs');
    if (savedLogs) {
      setSiteLogs(JSON.parse(savedLogs));
    } else {
      const initialLogs = [
        { id: 'LOG-301', project: 'IOCL Paradip Storage Raft', slumpTest: '120 mm', steelCheck: 'Approved', notes: 'Raft rebar inspection completed. Spacer block placement matches drawings.', date: '2026-07-02', logger: 'Debdatta Chakraborty' }
      ];
      setSiteLogs(initialLogs);
      localStorage.setItem('deyan_site_logs', JSON.stringify(initialLogs));
    }

    // Load Invoices
    const savedInvoices = localStorage.getItem('deyan_invoices');
    if (savedInvoices) {
      setInvoices(JSON.parse(savedInvoices));
    } else {
      setInvoices(initialInvoices);
      localStorage.setItem('deyan_invoices', JSON.stringify(initialInvoices));
    }
  }, []);

  const handleQualifyLead = (id: string) => {
    const updated = leads.map((lead) => {
      if (lead.id === id) {
        return { ...lead, status: 'qualified' as const };
      }
      return lead;
    });
    setLeads(updated);
    localStorage.setItem('deyan_leads', JSON.stringify(updated));
  };

  const handleArchiveLead = (id: string) => {
    const updated = leads.map((lead) => {
      if (lead.id === id) {
        return { ...lead, status: 'archived' as const };
      }
      return lead;
    });
    setLeads(updated);
    localStorage.setItem('deyan_leads', JSON.stringify(updated));
  };

  const handleSaveSEO = (e: React.FormEvent) => {
    e.preventDefault();
    setSeoSuccess(true);
    setTimeout(() => setSeoSuccess(false), 3000);
  };

  // Compute stats
  const totalLeads = leads.length;
  const newLeads = leads.filter(l => l.status === 'new').length;
  const completedInvoices = invoices.filter(i => i.status === 'paid').length;
  const pendingRevenue = invoices
    .filter(i => i.status !== 'paid')
    .reduce((sum, inv) => {
      const val = parseInt(inv.amount.replace(/[^\d]/g, '')) || 0;
      return sum + val;
    }, 0);

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-12">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-8 relative z-10 border-b border-white/5 pb-6">
        <div className="space-y-1">
          <span className="text-[10px] tracking-[0.25em] text-accent-cyan uppercase font-semibold">Control Center</span>
          <h1 className="text-2xl md:text-3xl font-extrabold uppercase tracking-tight">Admin Operations Panel</h1>
          <p className="text-xs text-white/50 font-light">Firm metrics, CRM Leads, and search crawler controls</p>
        </div>
      </div>

      {/* Stats row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
        <div className="glass p-5 rounded-xl border border-white/5 space-y-1">
          <span className="text-[9px] uppercase tracking-wider text-white/40 font-light block">Open CRM Leads</span>
          <span className="text-2xl font-bold font-mono text-white">{newLeads} <span className="text-xs text-white/35 font-normal">/ {totalLeads} total</span></span>
        </div>
        <div className="glass p-5 rounded-xl border border-white/5 space-y-1">
          <span className="text-[9px] uppercase tracking-wider text-white/40 font-light block">Revenue Invoiced</span>
          <span className="text-2xl font-bold font-mono text-accent-cyan">₹{pendingRevenue.toLocaleString('en-IN')}</span>
        </div>
        <div className="glass p-5 rounded-xl border border-white/5 space-y-1">
          <span className="text-[9px] uppercase tracking-wider text-white/40 font-light block">Paid Billings</span>
          <span className="text-2xl font-bold font-mono text-white">{completedInvoices} <span className="text-xs text-white/35 font-normal">completed</span></span>
        </div>
        <div className="glass p-5 rounded-xl border border-white/5 space-y-1">
          <span className="text-[9px] uppercase tracking-wider text-white/40 font-light block">Site Inspection Sheets</span>
          <span className="text-2xl font-bold font-mono text-white">{siteLogs.length} registered</span>
        </div>
      </section>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10 items-start">
        
        {/* Left: CRM Leads Management & site logs list (2/3 columns) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* CRM Leads */}
          <div className="glass p-6 md:p-8 rounded-2xl border border-white/5 space-y-6">
            <h3 className="text-base font-bold uppercase tracking-tight flex items-center gap-2">
              <Mail className="w-5 h-5 text-accent-cyan" />
              Incoming Consultancy Leads
            </h3>

            <div className="space-y-4">
              {leads.map((lead) => (
                <div key={lead.id} className="p-5 rounded-xl bg-primary/45 border border-white/5 space-y-3">
                  <div className="flex items-center justify-between text-xs gap-4">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{lead.name}</span>
                      <span className="text-white/40">({lead.company})</span>
                    </div>
                    
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                      lead.status === 'qualified'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : lead.status === 'archived'
                        ? 'bg-white/5 text-white/45 border border-white/10'
                        : 'bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/20'
                    }`}>
                      {lead.status}
                    </span>
                  </div>

                  <div className="text-xs space-y-1">
                    <p className="text-[10px] text-white/40 font-mono">Type: {lead.projectType} | Contact: {lead.email}</p>
                    <p className="text-white/70 leading-relaxed font-light">{lead.message}</p>
                  </div>

                  {lead.status === 'new' && (
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        onClick={() => handleArchiveLead(lead.id)}
                        className="px-3 py-1.5 border border-white/10 hover:border-white/20 rounded text-[10px] uppercase tracking-wider font-bold text-white/60 hover:text-white transition-colors"
                      >
                        Archive
                      </button>
                      <button
                        onClick={() => handleQualifyLead(lead.id)}
                        className="px-3 py-1.5 bg-accent-cyan hover:bg-white text-primary rounded text-[10px] uppercase tracking-wider font-bold transition-colors"
                      >
                        Qualify Lead
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Operational logs */}
          <div className="glass p-6 md:p-8 rounded-2xl border border-white/5 space-y-6">
            <h3 className="text-base font-bold uppercase tracking-tight flex items-center gap-2">
              <Cpu className="w-5 h-5 text-accent-cyan" />
              Engineers Site Logbook
            </h3>

            <div className="divide-y divide-white/5">
              {siteLogs.map((log) => (
                <div key={log.id} className="py-4 first:pt-0 last:pb-0 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-4">
                    <h4 className="font-semibold text-white">{log.project}</h4>
                    <span className="font-mono text-[10px] text-white/40">{log.date}</span>
                  </div>
                  <div className="flex flex-wrap gap-3 text-[10px] font-mono text-white/50">
                    <span>Slump Test: <span className="text-accent-cyan">{log.slumpTest}</span></span>
                    <span>•</span>
                    <span>Steel spacing: <span className="text-accent-blue">{log.steelCheck}</span></span>
                    <span>•</span>
                    <span>Inspector: {log.logger}</span>
                  </div>
                  <p className="text-white/70 leading-relaxed font-light">{log.notes}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: CMS / SEO controls (1/3 column) */}
        <div className="space-y-8">
          <div className="glass-premium p-6 rounded-2xl border border-white/10 space-y-6">
            <div className="flex items-center gap-2.5 text-accent-cyan border-b border-white/5 pb-3">
              <Settings className="w-5 h-5" />
              <h3 className="text-sm uppercase tracking-widest text-white font-bold">SEO & Metadata CMS</h3>
            </div>

            <form onSubmit={handleSaveSEO} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-white/55 block">Global Site Title</label>
                <input
                  type="text"
                  required
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  className="w-full bg-primary border border-white/10 rounded px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-white/55 block">Meta Description</label>
                <textarea
                  rows={4}
                  required
                  value={seoDesc}
                  onChange={(e) => setSeoDesc(e.target.value)}
                  className="w-full bg-primary border border-white/10 rounded px-3 py-2 text-xs text-white resize-none"
                />
              </div>

              {seoSuccess && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs rounded text-center">
                  SEO properties successfully written.
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2 bg-accent-cyan text-primary hover:bg-white rounded font-bold text-xs uppercase tracking-widest transition-colors"
              >
                Save Settings
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
