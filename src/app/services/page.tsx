'use client';

import { useState } from 'react';
import { CheckCircle2, FileSpreadsheet, Send, MessageSquare } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
}

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState<number>(0);
  
  // Quote form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [desc, setDesc] = useState('');
  const [success, setSuccess] = useState(false);

  const disciplines = [
    {
      sheet: 'S-01',
      title: 'Master Planning & Landscaping',
      desc: 'Master plans for townships or regions, addressing land use, transportation, housing, infrastructure and environmental sustainability.'
    },
    {
      sheet: 'S-02',
      title: 'Architectural Planning',
      desc: 'Plans developed against building codes, safety and functionality — without compromising aesthetics.'
    },
    {
      sheet: 'S-03',
      title: 'Structural Design & Detailing',
      desc: 'Designs that adhere to codes and safety standards, built around sustainability and economy.'
    },
    {
      sheet: 'S-04',
      title: 'Exterior Design & 3D Elevation',
      desc: 'Exteriors designed around landscape, adjacent buildings, climate and lifestyle for a harmonious fit.'
    },
    {
      sheet: 'S-05',
      title: 'R&D Projects',
      desc: 'New ideas and concepts widening our scope into Bridge & Railway Engineering, Water Resource Engineering & Geotech Engineering.'
    },
    {
      sheet: 'S-06',
      title: 'Interior Design',
      desc: 'Technical and creative skill combined to create comfortable, functional, visually appealing space.'
    },
    {
      sheet: 'S-07',
      title: 'Estimation & Costing',
      desc: 'Clear understanding of project scope, backed by reliable sourcing, for accurate estimates.'
    },
    {
      sheet: 'S-08',
      title: 'Project Management Services',
      desc: 'The expertise, resources, strategic plan and support to see projects through to completion.'
    }
  ];

  const testimonials: Testimonial[] = [
    {
      quote: '"Deyan is a team of excellent and quality driven engineers. They provide beautiful interiors and state-of-the-art exterior looks while emphasising quality. Quite new in this vast field, yet their accomplishments are praiseworthy."',
      author: 'Er. Rajdeep Dasgupta — Execution Engineer, ITD Cementation India Ltd'
    },
    {
      quote: '"They don\'t just design new houses — they transform old buildings into new ones at minimum cost. Commendable contribution to making our home in a very short period."',
      author: 'Mr. Debranjan Khanda — Teacher'
    },
    {
      quote: '"Very collaborative and outstanding work — they gave me the accurate design I wanted, down to every detail, and handled the budget segment well."',
      author: 'Mr. Saiket Paul — Interior Contractor'
    },
    {
      quote: '"Their performance has been outstanding in every regard — professionalism, sensitivity to our needs, and a real desire to finish on time and within budget."',
      author: 'Ms. Sudeshna Chakraborty — Engineer, ACC Limited'
    },
    {
      quote: '"Skilled work, advanced ideas, minimum cost. Strongly recommended for anyone planning a house."',
      author: 'Dr. Narayan Ch. Bera — Professor, KIIT University'
    },
    {
      quote: '"The brainstorming and in-depth analysis they undergo to ensure you get what you need is remarkable — modern problems really do get a modern solution here."',
      author: 'Er. Aadesh Srivastava — IT Engineer'
    }
  ];

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    const newLead = {
      id: `LD-${Math.floor(Math.random() * 900) + 100}`,
      name,
      company: 'Individual Developer',
      email,
      projectType: disciplines[activeTab].title,
      message: desc || `Requested scope on ${disciplines[activeTab].title}`,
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
    setDesc('');
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-24">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />

      {/* Header / Page Hero */}
      <div className="space-y-6 pt-8 relative z-10">
        <span className="text-[10px] tracking-[0.3em] text-accent-cyan uppercase font-semibold">Home / Services</span>
        <h1 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-foreground">
          Structural &amp; Architectural Consultancy, end to end.
        </h1>
        <p className="max-w-3xl text-sm md:text-base text-steel font-light leading-relaxed">
          Design, detailing and supervision for Residential, Commercial &amp; Industrial spaces — hassle-free building consultancy, construction, interior fixtures, repair, maintenance and management, built on sustainable, innovation-led standards.
        </p>
      </div>

      {/* 8 Disciplines Grid */}
      <section className="space-y-12 relative z-10">
        <div className="space-y-2">
          <span className="eyebrow">Sheet 01 — Our Expertise On</span>
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-foreground">Eight disciplines, one team.</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0.5 bg-paper-line border border-paper-line">
          {disciplines.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`p-6 text-left flex flex-col justify-between min-h-[220px] transition-all duration-300 ${
                activeTab === idx
                  ? 'bg-foreground text-background border-l-2 border-accent-cyan'
                  : 'bg-primary/50 text-foreground hover:bg-primary border border-secondary'
              }`}
            >
              <div className="space-y-3">
                <span className={`text-[10px] font-mono block ${activeTab === idx ? 'text-accent-cyan' : 'text-accent-blue'}`}>
                  {item.sheet}
                </span>
                <h3 className="text-sm font-bold uppercase tracking-tight">{item.title}</h3>
                <p className={`text-xs font-light leading-relaxed ${activeTab === idx ? 'text-background/70' : 'text-steel'}`}>
                  {item.desc}
                </p>
              </div>
              
              {activeTab === idx && (
                <span className="text-[9px] font-mono text-accent-cyan uppercase tracking-wider block mt-4">
                  Selected Discipline
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Detail Inquire Split */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-12 relative z-10 items-start">
        {/* Left: Active Discipline Detail (3/5 cols) */}
        <div className="lg:col-span-3 space-y-6">
          <span className="eyebrow">Discipline Specifications</span>
          <h2 className="text-2xl font-bold uppercase text-foreground">
            {disciplines[activeTab].title}
          </h2>
          <p className="text-sm text-steel leading-relaxed font-light">
            Deyan Studio ensures all drafts and calculations for {disciplines[activeTab].title} comply fully with municipal building bye-laws and national safety parameters. We assign certified engineering project managers to oversee execution schedules on site.
          </p>

          <div className="space-y-3 pt-4">
            <h4 className="text-xs uppercase tracking-widest text-accent-blue font-bold">Standard Review Process</h4>
            <ul className="space-y-2 text-xs text-steel font-light">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-cyan shrink-0" />
                Initial site soil logs evaluation & conceptual drafting.
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-cyan shrink-0" />
                3D modeling elevation synchronizations in BIM.
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-cyan shrink-0" />
                Ductile detailing audits matching seismic load calculations.
              </li>
            </ul>
          </div>
        </div>

        {/* Right: Inquire Form (2/5 cols) */}
        <div className="lg:col-span-2 glass p-8 rounded-lg border border-secondary space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-accent-cyan">
              <FileSpreadsheet className="w-5 h-5" />
              <span className="text-xs uppercase tracking-widest font-bold font-mono">Scope Request</span>
            </div>
            <h3 className="text-base font-bold uppercase text-foreground">Inquire about {disciplines[activeTab].title}</h3>
            <p className="text-[11px] text-foreground/50 font-light leading-relaxed">
              Submit your project layout parameters to our design consultants.
            </p>
          </div>

          <form onSubmit={handleLeadSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-foreground/50 block">Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Saiket Paul"
                className="w-full bg-background border border-secondary rounded px-3 py-2 text-xs text-foreground placeholder-foreground/20 focus:outline-none focus:border-accent-cyan"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-foreground/50 block">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. saiket@gmail.com"
                className="w-full bg-background border border-secondary rounded px-3 py-2 text-xs text-foreground placeholder-foreground/20 focus:outline-none focus:border-accent-cyan"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-foreground/50 block">Message Details</label>
              <textarea
                rows={3}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Describe size, location and required timelines..."
                className="w-full bg-background border border-secondary rounded px-3 py-2 text-xs text-foreground placeholder-foreground/20 focus:outline-none focus:border-accent-cyan resize-none"
              />
            </div>

            {success && (
              <div className="p-3 bg-accent-cyan/15 border border-accent-cyan/20 text-accent-cyan text-[11px] rounded text-center font-mono">
                Scope inquiry successfully registered in CRM database!
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-accent-cyan text-black hover:bg-foreground hover:text-background transition-colors rounded text-xs uppercase tracking-widest font-bold shadow-[0_0_10px_rgba(232,163,61,0.2)]"
            >
              Submit Enquiry
            </button>
          </form>
        </div>
      </section>

      {/* Testimonials Carousel Section */}
      <section className="section-paper rounded-lg p-8 md:p-12 relative z-10 space-y-12 border border-secondary">
        <div className="space-y-2">
          <span className="eyebrow text-accent-blue">Sheet 02 — Client Testimonials</span>
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            What clients say after the handover.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testi, idx) => (
            <blockquote key={idx} className="bg-primary border border-secondary p-6 rounded flex flex-col justify-between space-y-4">
              <p className="text-xs text-foreground font-light leading-relaxed italic">
                {testi.quote}
              </p>
              <footer className="text-[10px] font-mono text-accent-blue border-t border-secondary pt-3 mt-2">
                {testi.author}
              </footer>
            </blockquote>
          ))}
        </div>
        
        <p className="text-center text-xs font-mono text-steel pt-4">
          + eleven more client testimonials on file — ask us for the full set.
        </p>
      </section>
    </div>
  );
}
