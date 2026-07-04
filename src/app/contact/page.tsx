'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Calendar, CheckSquare } from 'lucide-react';
import canvasConfetti from 'canvas-confetti';

export default function ContactPage() {
  // Appointment Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [sector, setSector] = useState('Residential');
  const [date, setDate] = useState('2026-07-06');
  const [time, setTime] = useState('10:00 AM');
  const [notes, setNotes] = useState('');
  const [success, setSuccess] = useState(false);

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    // Simulate saving appointment to CRM leads list
    const newLead = {
      id: `LD-${Math.floor(Math.random() * 900) + 100}`,
      name,
      company: 'Individual Developer',
      email,
      projectType: `Consultation (${sector}) - Scheduled for ${date} at ${time}`,
      message: notes || 'Requested structural vetting consultation.',
      status: 'new' as const,
      date: new Date().toISOString().split('T')[0]
    };

    const existingLeads = localStorage.getItem('deyan_leads');
    const leadsList = existingLeads ? JSON.parse(existingLeads) : [];
    leadsList.push(newLead);
    localStorage.setItem('deyan_leads', JSON.stringify(leadsList));

    setSuccess(true);
    setName('');
    setEmail('');
    setNotes('');

    // Confetti effect!
    canvasConfetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#E8A33D', '#B1492E', '#ffffff']
    });

    setTimeout(() => setSuccess(false), 6000);
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-16">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />

      {/* Header */}
      <div className="space-y-6 pt-8 relative z-10">
        <span className="text-[10px] tracking-[0.3em] text-accent-cyan uppercase font-semibold">Contact</span>
        <h1 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-foreground">Initiate Consultation</h1>
        <p className="max-w-2xl text-sm md:text-base text-foreground/60 font-light leading-relaxed">
          Request structural inspections or schedule blueprint vetting. Connect with our engineering centers in West Bengal and Odisha.
        </p>
      </div>

      {/* Main Grid split */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-12 relative z-10 items-stretch">
        
        {/* Left: Contact Info and Mock Dark Map (2/5 columns) */}
        <div className="lg:col-span-2 space-y-8 flex flex-col justify-between">
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-tight text-foreground">Our Offices</h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-accent-cyan shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <h4 className="font-bold text-foreground uppercase tracking-wider">Registered Address</h4>
                  <p className="text-foreground/60 leading-relaxed font-light">
                    Deshapran Sarani, Contai, Brahmatala, Purba Medinipur, West Bengal - 721401
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-accent-cyan shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <h4 className="font-bold text-foreground uppercase tracking-wider">Odisha Operations</h4>
                  <p className="text-foreground/60 leading-relaxed font-light">
                    Bhubaneswar, Khurda, Odisha - 751024
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-accent-cyan shrink-0" />
                <div className="text-xs">
                  <h4 className="font-bold text-foreground uppercase tracking-wider">Electronic Mail</h4>
                  <p className="text-foreground/60 font-light font-mono">info@deyan.in</p>
                </div>
              </div>
            </div>
          </div>

          {/* Abstract dark engineering map widget representing offices */}
          <div className="relative h-[200px] rounded-xl bg-primary/30 border border-secondary blueprint-grid flex items-center justify-center p-4">
            <div className="absolute inset-0 blueprint-grid-fine opacity-20 pointer-events-none" />
            <svg viewBox="0 0 100 100" className="w-full h-full text-foreground/5 stroke-current stroke-[0.5] fill-none">
              <path d="M 20 20 L 80 20 L 80 80 L 20 80 Z M 50 20 V 80 M 20 50 H 80" />
              {/* Coordinates indicators */}
              <circle cx="50" cy="50" r="4" className="fill-accent-cyan stroke-accent-cyan animate-pulse" />
              <circle cx="65" cy="55" r="3" className="fill-accent-blue stroke-accent-blue" />
            </svg>
            <div className="absolute bottom-2 left-3 text-[8px] font-mono text-foreground/20 select-none">
              MAP_REF: PURBA_MEDINIPUR // BHUBANESWAR
            </div>
          </div>
        </div>

        {/* Right: Consultation Scheduler Form (3/5 columns) */}
        <div className="lg:col-span-3 glass-premium p-8 rounded-2xl border border-secondary space-y-6 text-foreground">
          <div className="space-y-2 border-b border-secondary pb-3">
            <div className="flex items-center gap-2 text-accent-cyan">
              <Calendar className="w-5 h-5" />
              <span className="text-xs uppercase tracking-widest font-bold">Appointment Scheduler</span>
            </div>
            <h3 className="text-xl font-bold text-foreground uppercase">Schedule Engineering Consultation</h3>
            <p className="text-xs text-foreground/45 font-light leading-relaxed">
              Book a digital meeting slot with our principal structural design reviewers.
            </p>
          </div>

          <form onSubmit={handleScheduleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-foreground/60 block">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Debdatta Chakraborty"
                  className="w-full bg-background border border-secondary rounded px-3 py-2 text-xs text-foreground placeholder-foreground/20 focus:outline-none focus:border-accent-cyan"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-foreground/60 block">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. debdatta@gmail.com"
                  className="w-full bg-background border border-secondary rounded px-3 py-2 text-xs text-foreground placeholder-foreground/20 focus:outline-none focus:border-accent-cyan"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-foreground/60 block">Project Sector</label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full bg-background border border-secondary rounded px-3 py-2 text-xs text-foreground focus:outline-none focus:border-accent-cyan"
                >
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Industrial">Industrial</option>
                  <option value="Infrastructure">Infrastructure</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-foreground/60 block">Preferred Date</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-background border border-secondary rounded px-3 py-2 text-xs text-foreground focus:outline-none focus:border-accent-cyan"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-foreground/60 block">Preferred Slot</label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-background border border-secondary rounded px-3 py-2 text-xs text-foreground focus:outline-none focus:border-accent-cyan"
                >
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:30 AM">11:30 AM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="04:30 PM">04:30 PM</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-wider text-foreground/60 block">Scope of Review / Vetting Notes</label>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Mention general specifications, foundation depths, soil bearing capacities..."
                className="w-full bg-background border border-secondary rounded px-3 py-2 text-xs text-foreground placeholder-foreground/20 focus:outline-none focus:border-accent-cyan resize-none"
              />
            </div>

            {success && (
              <div className="p-3.5 bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan text-xs rounded text-center">
                Consultation successfully booked! A meeting invite has been drafted. Registered in Admin CRM.
              </div>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-accent-cyan text-black hover:bg-foreground hover:text-background transition-all rounded text-xs uppercase tracking-widest font-bold shadow-[0_0_15px_rgba(232,163,61,0.25)]"
            >
              Book meeting slot
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
