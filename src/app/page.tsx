'use client';

import Link from 'next/link';
import { ArrowRight, Cpu, Layers, HardHat, Award } from 'lucide-react';
import { motion } from 'framer-motion';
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
    <div className="relative w-full overflow-hidden">
      {/* Background blueprint grid overlay */}
      <div className="absolute inset-0 blueprint-grid opacity-[0.03] pointer-events-none" />

      {/* 1. HERO SECTION (Luxury Editorial Split) */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-16 pb-24 px-6 md:px-12 border-b border-secondary">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Typography (7/12) */}
          <div className="lg:col-span-7 space-y-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="space-y-4"
            >
              <span className="eyebrow">Sheet 01 — Introduction</span>
              <h1 className="text-5xl sm:text-7xl font-light tracking-tight leading-[1.05] text-foreground uppercase">
                Spaces carved <br />
                with <span className="font-serif-luxury italic text-accent-cyan lowcase normal-case">precision.</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="max-w-xl text-sm sm:text-base text-foreground/70 font-light leading-relaxed"
            >
              Deyan Studio is a high-end design consortium offering full-fledged Interior Architecture, Structural &amp; Architectural Consultancy, and Project Management — building spaces that stand the test of time across India.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Opening Corporate Profile PDF (Mock Link)');
                }}
                className="px-8 py-4 text-xs font-mono uppercase tracking-widest bg-accent-cyan text-black hover:bg-foreground hover:text-background transition-all duration-400 rounded-none shadow-sm"
              >
                Corporate Profile ↓
              </a>
              <Link
                href="/contact"
                className="px-8 py-4 text-xs font-mono uppercase tracking-widest border border-secondary hover:border-foreground transition-all duration-400 rounded-none"
              >
                Enquire Now
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Dynamic CAD Blueprint Plate (5/12) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5 relative z-10 w-full max-w-md mx-auto aspect-[4/5] border border-secondary bg-[#0C121E] p-5 flex flex-col justify-between overflow-hidden rounded-none shadow-xl"
          >
            {/* Fine grids and viewport frames */}
            <div className="absolute inset-0 blueprint-grid-fine opacity-10 pointer-events-none" />
            <span className="absolute top-4 left-4 w-3 h-3 border-t border-l border-accent-cyan/60" />
            <span className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-accent-cyan/60" />

            <div className="flex justify-between items-center text-[8px] font-mono text-accent-cyan/50 uppercase tracking-widest">
              <span>Fig. 01 // Interactive Viewport</span>
              <span>ds_v6.0</span>
            </div>

            {/* Interactive wireframe engine inside CAD viewport */}
            <div className="grow w-full flex items-center justify-center relative my-4 min-h-[260px]">
              <WireframeCanvas />
            </div>

            <div className="flex justify-between items-center text-[8px] font-mono text-white/35">
              <span>DEYAN STUDIO // STRUCTURAL CAD</span>
              <span>SCALE: NTS</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dim-line stat row under hero */}
      <section className="border-b border-secondary py-8 px-6 md:px-12 bg-primary/20">
        <div className="max-w-7xl mx-auto">
          <StatsCounter />
        </div>
      </section>

      {/* 2. ABOUT EDITORIAL (Sheet 02 - Who We Are) */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          <div className="lg:col-span-7 space-y-6">
            <span className="eyebrow">Sheet 02 — Who We Are</span>
            <h2 className="text-4xl sm:text-5xl font-light text-foreground uppercase leading-none">
              Since 2019, engineering for the <br />
              <span className="font-serif-luxury italic text-accent-cyan normal-case">long span.</span>
            </h2>
            <p className="text-sm text-foreground/75 leading-relaxed font-light max-w-2xl">
              Backed by veteran academicians, industrial experts, and versatile designers, Deyan Studio bridges the gap between raw structural integrity and bespoke luxury interior spaces. We are known for our aggressive, optimized structural engineering and our curated interior design layouts.
            </p>
            <p className="text-sm text-foreground/75 leading-relaxed font-light max-w-2xl">
              From our offices in West Bengal and Odisha, we coordinate projects across residential, commercial, and heavy industrial domains with sustainable, innovation-led standards.
            </p>
            <div className="pt-4">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 px-8 py-4 text-xs font-mono uppercase tracking-widest bg-foreground text-background hover:bg-accent-cyan hover:text-black transition-all duration-300"
              >
                Our History
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-primary border border-secondary p-8 space-y-8">
            <span className="eyebrow">Standout Credentials</span>
            <ul className="space-y-6">
              {credentials.map((cred, idx) => (
                <li key={idx} className="flex gap-4 items-start text-xs">
                  <span className="font-mono text-accent-cyan font-bold text-sm pt-0.5">{cred.num}.</span>
                  <div className="space-y-1">
                    <h4 className="font-bold text-foreground uppercase tracking-wide">{cred.title}</h4>
                    <p className="text-foreground/70 font-light leading-relaxed">{cred.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES (Gensler-Style List) */}
      <section className="py-24 px-6 md:px-12 border-t border-secondary bg-primary/20">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="space-y-2">
            <span className="eyebrow">Sheet 03 — Our Expertise</span>
            <h2 className="text-4xl sm:text-5xl font-light text-foreground uppercase">Our Design Disciplines</h2>
            <p className="max-w-xl text-sm text-foreground/60 font-light leading-relaxed">
              curated architectural planning, structural detailing, R&amp;D innovations, and high-end interior solutions under one studio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {serviceCards.map((card, idx) => (
              <Link
                key={idx}
                href={card.href}
                className="bg-background border border-secondary p-8 hover:border-accent-cyan transition-all duration-300 min-h-[220px] flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <span className="text-[10px] font-mono text-accent-cyan block uppercase">{card.no}</span>
                  <h3 className="text-lg font-bold uppercase tracking-tight text-foreground group-hover:text-accent-cyan transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-foreground/60 font-light leading-relaxed">{card.desc}</p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-[9px] font-mono text-accent-cyan uppercase tracking-wider font-bold pt-4 group-hover:underline">
                  Specifications →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FOUNDER STAMP TIMELINE */}
      <section className="border-t border-secondary py-20 px-6 md:px-12 bg-background">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-10 text-center sm:text-left">
          <div className="stamp border-accent-cyan text-accent-cyan flex-shrink-0">
            FOUNDER<br />APPROVED
          </div>
          <div className="space-y-4">
            <blockquote className="text-2xl md:text-3xl font-light font-serif-luxury italic leading-relaxed text-foreground">
              &ldquo;We shape spaces that echo structural longevity, and drape them in interior details that speak of luxury.&rdquo;
            </blockquote>
            <cite className="text-xs text-foreground/50 font-mono block uppercase tracking-widest">
              — Debarshi Sahoo, Founder, Deyan Studio
            </cite>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE GEOLOCATION MAP */}
      <section className="py-24 border-t border-secondary bg-primary/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <InteractiveMap />
        </div>
      </section>

      {/* 6. FEATURED BLUEPRINT CASE STUDIES */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="eyebrow">Featured Work</span>
            <h2 className="text-4xl sm:text-5xl font-light text-foreground uppercase">Case Studies</h2>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest border border-secondary hover:border-foreground px-8 py-4 rounded bg-background text-foreground transition-all duration-300"
          >
            All Blueprints
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.slice(0, 2).map((project) => (
            <div key={project.id} className="bg-background border border-secondary rounded overflow-hidden flex flex-col justify-between group hover:border-accent-cyan transition-all duration-500">
              <div className="p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded text-[9px] uppercase tracking-wider bg-primary text-foreground border border-secondary font-mono font-semibold">
                    {project.sector}
                  </span>
                  <span className="text-xs text-foreground/45 font-mono">{project.year}</span>
                </div>
                
                <h3 className="text-2xl font-light text-foreground uppercase tracking-tight group-hover:text-accent-cyan transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-steel font-mono -mt-3">{project.location}</p>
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

              <div className="bg-primary/20 border-t border-secondary p-6 flex justify-between items-center group-hover:bg-accent-cyan/5 transition-colors">
                <span className="text-xs text-steel font-light">Inspect structural drawings</span>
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
