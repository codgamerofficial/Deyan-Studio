'use client';

import { useState } from 'react';
import { CheckCircle2, FileSpreadsheet, Send, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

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
      desc: 'Master plans for townships or regions, addressing land use, transportation, housing, infrastructure, and environmental sustainability.'
    },
    {
      sheet: 'S-02',
      title: 'Architectural Planning',
      desc: 'Plans developed against building codes, safety, and functionality — without compromising aesthetics.'
    },
    {
      sheet: 'S-03',
      title: 'Structural Design & Detailing',
      desc: 'Designs that adhere to codes and safety standards, built around sustainability and economy.'
    },
    {
      sheet: 'S-04',
      title: 'Exterior Design & 3D Elevation',
      desc: 'Exteriors designed around landscape, adjacent buildings, climate, and lifestyle for a harmonious fit.'
    },
    {
      sheet: 'S-05',
      title: 'R&D Projects',
      desc: 'New ideas and concepts widening our scope into Bridge & Railway Engineering, Water Resource Engineering, and Geotechnical Engineering.'
    },
    {
      sheet: 'S-06',
      title: 'Interior Design',
      desc: 'Technical and creative skill combined to create comfortable, functional, and visually appealing spaces.'
    },
    {
      sheet: 'S-07',
      title: 'Estimation & Costing',
      desc: 'Clear understanding of project scope, backed by reliable sourcing, for accurate estimates.'
    },
    {
      sheet: 'S-08',
      title: 'Project Management Services',
      desc: 'The expertise, resources, strategic plan, and support to see projects through to completion.'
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
    <div className="relative w-full overflow-hidden">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid opacity-[0.03] pointer-events-none" />

      {/* Hero Header */}
      <section className="pt-20 pb-16 px-6 md:px-12 max-w-7xl mx-auto border-b border-secondary/50">
        <div className="space-y-6 max-w-4xl">
          <span className="eyebrow">Sheet 03 — Capabilities Index</span>
          <h1 className="text-4xl md:text-7xl font-light uppercase tracking-tight text-foreground">
            Strategic design, <br />
            from <span className="font-serif-luxury italic text-accent-cyan normal-case">blueprint</span> to completion.
          </h1>
          <p className="text-sm md:text-base text-foreground/75 font-light leading-relaxed max-w-2xl">
            Design, detailing, and supervision coordinates for Residential, Commercial &amp; Industrial properties. We deliver end-to-end architectural plans, structural engineering models, and bespoke interior spaces.
          </p>
        </div>
      </section>

      {/* 8 Disciplines Layout Split */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
        
        {/* Left List of Disciplines (5/12) */}
        <div className="lg:col-span-5 space-y-4">
          <span className="eyebrow">Disciplines Directory</span>
          <div className="space-y-2">
            {disciplines.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`w-full text-left p-4 transition-all duration-300 border flex justify-between items-center ${
                  activeTab === idx
                    ? 'bg-foreground text-background border-accent-cyan'
                    : 'bg-primary/20 text-foreground hover:bg-primary/40 border-secondary'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`text-[10px] font-mono ${activeTab === idx ? 'text-accent-cyan' : 'text-steel'}`}>
                    {item.sheet}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-tight">{item.title}</span>
                </div>
                <span className="text-xs font-mono">→</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Detail Panel (7/12) */}
        <div className="lg:col-span-7 space-y-8 bg-primary/20 border border-secondary p-8 rounded-none flex flex-col justify-between min-h-[420px]">
          <div className="space-y-6">
            <div className="flex justify-between items-center text-[9px] font-mono text-steel uppercase border-b border-secondary pb-4">
              <span>Discipline Spec Sheet</span>
              <span>INDEX: {disciplines[activeTab].sheet}</span>
            </div>

            <h2 className="text-3xl font-light uppercase text-foreground">
              {disciplines[activeTab].title}
            </h2>
            
            <p className="text-xs text-foreground/75 leading-relaxed font-light">
              {disciplines[activeTab].desc} We ensure all calculations conform to national code requirements and municipality regulations, delivering comprehensive structural analysis blueprints and 3D interior design mockups.
            </p>

            <div className="space-y-4 pt-4 border-t border-secondary">
              <h4 className="text-[10px] uppercase tracking-widest text-accent-cyan font-mono font-bold">Standard Review Milestones</h4>
              <ul className="space-y-3 text-xs text-foreground/70 font-light">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-accent-cyan shrink-0" />
                  Conceptual layout drafts &amp; spatial orientation analysis.
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-accent-cyan shrink-0" />
                  BIM structural detailing &amp; material schedule modeling.
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-accent-cyan shrink-0" />
                  Final drawing approvals &amp; site execution supervisions.
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-secondary pt-6 flex justify-end">
            <span className="text-[9px] font-mono text-accent-cyan uppercase tracking-widest font-bold">
              STATUS: Active Core Discipline
            </span>
          </div>
        </div>
      </section>

      {/* Scope Request / Form (Luxury Split layout) */}
      <section className="py-20 border-t border-secondary/50 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <span className="eyebrow">Interactive Consultation</span>
            <h2 className="text-3xl md:text-5xl font-light uppercase tracking-tight text-foreground">
              Request a design <br />
              scope <span className="font-serif-luxury italic text-accent-cyan normal-case">consultation.</span>
            </h2>
            <p className="text-xs text-foreground/70 leading-relaxed font-light max-w-xl">
              Provide your details, structural parameters, or interior spacing guidelines. Our engineering consultants will analyze the criteria to compile a project layout draft.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#0C121E] border border-secondary p-8 rounded-none text-white space-y-6">
            <div className="space-y-1">
              <span className="text-[9px] font-mono uppercase tracking-widest text-accent-cyan block font-bold">Inquiry CRM Portal</span>
              <h3 className="text-base font-bold uppercase">Discipline: {disciplines[activeTab].title}</h3>
            </div>

            <form onSubmit={handleLeadSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[9px] font-mono uppercase tracking-wider text-white/40 block">Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Saiket Paul"
                  className="w-full bg-black/40 border border-white/10 rounded-none px-3 py-2 text-xs text-white placeholder-white/10 focus:outline-none focus:border-accent-cyan"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono uppercase tracking-wider text-white/40 block">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. saiket@gmail.com"
                  className="w-full bg-black/40 border border-white/10 rounded-none px-3 py-2 text-xs text-white placeholder-white/10 focus:outline-none focus:border-accent-cyan"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono uppercase tracking-wider text-white/40 block">Project Parameters</label>
                <textarea
                  rows={3}
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="e.g. 2,400 sq.ft residential plot, G+3 structure..."
                  className="w-full bg-black/40 border border-white/10 rounded-none px-3 py-2 text-xs text-white placeholder-white/10 focus:outline-none focus:border-accent-cyan resize-none"
                />
              </div>

              {success && (
                <div className="p-3 bg-accent-cyan/15 border border-accent-cyan/20 text-accent-cyan text-[10px] font-mono text-center">
                  Consultation request logged into CRM system!
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-accent-cyan text-black hover:bg-white hover:text-black transition-colors rounded-none text-xs uppercase tracking-widest font-bold font-mono"
              >
                Submit Consultation Request
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* Testimonials Review Block */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto border-t border-secondary/50 space-y-12">
        <div className="space-y-2">
          <span className="eyebrow">Fig. 07 / Client Reviews</span>
          <h2 className="text-3xl md:text-5xl font-light uppercase tracking-tight text-foreground">
            What Client Reviews Tell Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testi, idx) => (
            <blockquote key={idx} className="bg-primary/20 border border-secondary p-8 rounded-none flex flex-col justify-between space-y-6 hover:border-accent-cyan transition-colors">
              <p className="text-xs text-foreground/80 font-light leading-relaxed italic">
                {testi.quote}
              </p>
              <footer className="text-[9px] font-mono text-accent-cyan border-t border-secondary pt-4 uppercase tracking-widest font-bold">
                {testi.author}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
