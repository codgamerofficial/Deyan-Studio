'use client';

import Link from 'next/link';
import { ArrowRight, Cpu, Layers, HardHat, Award } from 'lucide-react';
import WireframeCanvas from '@/components/WireframeCanvas';
import InteractiveMap from '@/components/InteractiveMap';
import StatsCounter from '@/components/StatsCounter';
import { projects } from '@/lib/data';

export default function Home() {
  const serviceCards = [
    { no: 'S-01', title: 'Master Planning & Landscaping', desc: 'Master plans for townships or regions, addressing land use, transportation, housing, infrastructure and environmental sustainability.', href: '/services' },
    { no: 'S-02', title: 'Architectural Planning', desc: 'Plans developed against building codes, safety and functionality — without compromising aesthetics.', href: '/services' },
    { no: 'S-03', title: 'Structural Design & Detailing', desc: 'Designs that adhere to codes and safety standards, built around sustainability and economy.', href: '/services' },
    { no: 'S-04', title: 'Exterior Design & 3D Elevation', desc: 'Exteriors designed around landscape, adjacent buildings, climate and lifestyle for a harmonious fit.', href: '/services' }
  ];

  const credentials = [
    { num: '01', title: 'End-to-end consultancy', desc: 'Full building consultancy, from concept sketch to handover — nothing subcontracted out of sight.' },
    { num: '02', title: 'Balanced bench', desc: 'Veteran academicians and industrial experts working alongside a young, hungry execution team.' },
    { num: '03', title: 'Economic & on-time', desc: 'Optimised structural design that hits the number and the date, without cutting the standard.' }
  ];

  return (
    <div className="relative w-full">
      {/* 1. HERO SECTION (Working Blueprint Navy / Slate) */}
      <section className="relative bg-gradient-to-b from-primary to-background text-foreground pt-12 pb-16 px-6 md:px-12 overflow-hidden border-b border-secondary transition-colors duration-300">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-3 space-y-6 relative z-10">
            <span className="eyebrow">Sheet 01 — Introduction</span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-none text-foreground uppercase">
              Imagination. Design. <span className="text-accent-cyan">Excellence.</span>
            </h1>
            <p className="max-w-2xl text-sm sm:text-base text-foreground/80 font-light leading-relaxed">
              Deyan Studio is a consortium offering full-fledged Structural &amp; Architectural Consultancy, Construction, Interior Design &amp; Project Management — built on sustainable, innovation-led standards for Residential, Commercial &amp; Industrial clients across India.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Opening Corporate Profile PDF (Mock Link)');
                }}
                className="px-6 py-3 text-xs font-semibold uppercase tracking-widest bg-accent-cyan text-black hover:bg-foreground hover:text-background transition-all duration-300 rounded font-mono"
              >
                Corporate Profile ↓
              </a>
              <Link
                href="/contact"
                className="px-6 py-3 text-xs font-semibold uppercase tracking-widest border border-secondary bg-primary/20 hover:border-foreground transition-all duration-300 rounded font-mono"
              >
                Enquire Now
              </Link>
            </div>
          </div>

          {/* Right Hero Column: The LIVING Blueprint Sheet */}
          <div className="lg:col-span-2 relative z-10 w-full max-w-sm mx-auto aspect-[4/5] border border-white/20 bg-gradient-to-br from-[#0E1C33] to-[#234069] p-4 flex flex-col justify-between overflow-hidden rounded shadow-2xl">
            {/* Ticks and grids */}
            <div className="absolute inset-0 blueprint-grid-fine opacity-20 pointer-events-none" />
            <span className="absolute top-3 left-3 w-4 h-4 border-t border-l border-accent-cyan" />
            <span className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-accent-cyan" />

            <div className="flex justify-between items-center text-[9px] font-mono text-accent-cyan uppercase tracking-wider">
              <span>Fig. 01 / Live Elevation</span>
              <span>Ref: DS-2026-X</span>
            </div>

            {/* Rotating 3D wireframe directly inside the CAD box */}
            <div className="grow w-full flex items-center justify-center relative my-2 min-h-[220px]">
              <WireframeCanvas />
            </div>

            <div className="flex justify-between items-center text-[9px] font-mono text-white/55">
              <span>Deyan Studio © 2019—</span>
              <span>Scale 1:50</span>
            </div>
          </div>
        </div>

        {/* Dimension strip stat row under hero */}
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/14">
          <StatsCounter />
        </div>
      </section>

      {/* 2. ABOUT STRIP (Sheet 02 - Who We Are) */}
      <section className="section-paper py-20 px-6 md:px-12 border-b border-paper-line">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <div className="space-y-6">
            <span className="eyebrow">Sheet 02 — Who We Are</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground uppercase">
              Since 2019, engineering for the long span.
            </h2>
            <p className="text-xs text-steel leading-relaxed font-light">
              Deyan Studio is backed by working professionals, industrial experts and veteran academicians, operating with parallel expertise in both RCC &amp; Steel Design. We're known for economic, aggressive design practice — and for handing projects over on standards our clients can build a life on.
            </p>
            <p className="text-xs text-steel leading-relaxed font-light">
              We've completed multiple National Award-winning projects for organisations including INSDAG, IIT Bombay &amp; IIT Kharagpur, and we're building toward becoming India's leading structural consultancy.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs uppercase tracking-widest bg-accent-cyan text-black hover:bg-foreground hover:text-background transition-all duration-300 rounded font-semibold"
            >
              Learn More
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-6">
            <span className="eyebrow">What Makes Us Standout</span>
            <ul className="space-y-6">
              {credentials.map((cred, idx) => (
                <li key={idx} className="flex gap-4 items-start text-xs">
                  <span className="font-mono text-accent-blue font-bold text-sm pt-0.5">{cred.num}</span>
                  <div className="space-y-1">
                    <h4 className="font-bold text-foreground uppercase">{cred.title}</h4>
                    <p className="text-steel font-light leading-relaxed">{cred.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES DISCIPLINES */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto space-y-12">
        <div className="space-y-2">
          <span className="eyebrow">Sheet 03 — Our Expertise</span>
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-foreground">Our Services</h2>
          <p className="max-w-2xl text-xs text-steel font-light leading-relaxed">
            Design, detailing and supervision across residential, commercial and industrial work — pick a discipline, or let us scope the whole build.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0.5 bg-paper-line border border-paper-line">
          {serviceCards.map((card, idx) => (
            <Link
              key={idx}
              href={card.href}
              className="bg-background border border-secondary p-6 hover:bg-primary transition-colors duration-300 min-h-[200px] flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <span className="text-[10px] font-mono text-accent-blue block uppercase">{card.no}</span>
                <h3 className="text-sm font-bold uppercase tracking-tight text-foreground">{card.title}</h3>
                <p className="text-xs text-steel font-light leading-relaxed">{card.desc}</p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-[9px] font-mono text-accent-cyan uppercase tracking-wider font-bold">
                Details →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. FOUNDER QUOTE STAMP */}
      <section className="bg-primary text-foreground py-16 px-6 md:px-12 border-y border-secondary transition-colors duration-300">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-8 text-center sm:text-left">
          <div className="stamp border-accent-cyan text-accent-cyan">
            FOUNDER<br />APPROVED
          </div>
          <div className="space-y-3 flex-grow">
            <blockquote className="text-xl font-bold font-display italic leading-relaxed text-foreground">
              &ldquo;We are proud to craft the best possible solution for every client — and now they are part of our <span className="text-accent-cyan">One Billion Family.</span>&rdquo;
            </blockquote>
            <cite className="text-xs text-foreground/60 font-mono block">— Debarshi Sahoo, Founder, Deyan Studio</cite>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE NATIONAL FOOTPRINT MAP */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <InteractiveMap />
      </section>

      {/* 6. FEATURED BLUEPRINT CASE STUDIES */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="eyebrow">Featured Work</span>
            <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-foreground">Engineering Case Studies</h2>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-widest border border-secondary hover:border-accent-cyan px-6 py-3 rounded bg-background text-foreground transition-all duration-300"
          >
            View All Projects
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.slice(0, 2).map((project) => (
            <div key={project.id} className="bg-background border border-secondary rounded overflow-hidden flex flex-col justify-between group hover:border-accent-cyan transition-all duration-500">
              <div className="p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded text-[9px] uppercase tracking-wider bg-primary text-foreground border border-secondary font-mono font-semibold">
                    {project.sector}
                  </span>
                  <span className="text-xs text-steel font-mono">{project.year}</span>
                </div>
                
                <h3 className="text-xl font-bold tracking-tight text-foreground group-hover:text-accent-cyan transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-steel font-mono -mt-2">{project.location}</p>
                <p className="text-xs text-steel font-light leading-relaxed">
                  {project.description}
                </p>

                <div className="grid grid-cols-2 gap-4 border-t border-secondary pt-6">
                  {project.stats.slice(0, 2).map((stat, idx) => (
                    <div key={idx}>
                      <span className="text-[10px] text-steel block font-light uppercase tracking-wider">{stat.label}</span>
                      <span className="text-sm font-bold text-foreground font-mono">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-primary/30 border-t border-secondary p-6 flex justify-between items-center group-hover:bg-accent-cyan/5 transition-colors">
                <span className="text-xs text-steel group-hover:text-foreground transition-colors font-light">Explore blueprints & details</span>
                <Link
                  href={`/projects/${project.id}`}
                  className="w-10 h-10 rounded bg-background group-hover:bg-accent-cyan group-hover:text-primary flex items-center justify-center transition-all duration-500 border border-secondary"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
