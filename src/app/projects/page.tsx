'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, SlidersHorizontal, Scale, X, Layers, Award } from 'lucide-react';
import { projects, Project } from '@/lib/data';

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState<string>('All');
  
  // Comparison state
  const [compA, setCompA] = useState<string>('');
  const [compB, setCompB] = useState<string>('');
  const [isComparing, setIsComparing] = useState(false);

  const sectors = ['All', 'Residential', 'Commercial', 'Industrial', 'Infrastructure'];

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSector = selectedSector === 'All' || project.sector === selectedSector;
    return matchesSearch && matchesSector;
  });

  const projectA = projects.find((p) => p.id === compA);
  const projectB = projects.find((p) => p.id === compB);

  const sectorCards = [
    { no: 'Sector / 01', title: 'Residential Projects', desc: 'Homes designed and delivered from concept sketch to key-handover.' },
    { no: 'Sector / 02', title: 'Commercial Projects', desc: 'Retail, office and hospitality builds engineered for footfall and function.' },
    { no: 'Sector / 03', title: 'Industrial Projects', desc: 'Steel and RCC structures built to withstand real industrial load.' }
  ];

  const accomplishments = [
    { n: '100+', l: 'Projects Finished' },
    { n: '70+', l: 'Happy Clients' },
    { n: '04', l: 'National Award Projects' },
    { n: '50+', l: 'Years of Combined Experience' }
  ];

  const awardList = [
    { yr: '2018', title: 'Encode Steel' },
    { yr: '2019', title: 'INSDAG' },
    { yr: '2020', title: 'Bridge Builder' },
    { yr: '2021', title: 'INSDAG' },
    { yr: '2022', title: 'INSDAG — Archery' }
  ];

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-24">
      {/* Background blueprint grid overlay */}
      <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />

      {/* Header / Page Hero */}
      <div className="space-y-6 pt-8 relative z-10">
        <span className="text-[10px] tracking-[0.3em] text-accent-cyan uppercase font-semibold">Home / Projects</span>
        <h1 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-foreground">
          We've created our presence across the sectors.
        </h1>
        <p className="max-w-2xl text-sm md:text-base text-steel font-light leading-relaxed">
          From small residential jobs to large industrial builds — explore work across Residential, Commercial and Industrial categories.
        </p>
      </div>

      {/* Sector Overview Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        {sectorCards.map((sec, idx) => (
          <div key={idx} className="bg-primary/50 border border-secondary p-8 rounded flex flex-col justify-between min-h-[190px] space-y-4">
            <span className="text-[10px] font-mono text-accent-blue block uppercase">{sec.no}</span>
            <h3 className="text-lg font-bold text-foreground uppercase">{sec.title}</h3>
            <p className="text-xs text-steel font-light leading-relaxed">{sec.desc}</p>
            <span className="text-xs font-mono text-accent-cyan hover:underline cursor-pointer block pt-2">Browse sector →</span>
          </div>
        ))}
      </section>

      {/* Dynamic Projects Filter & Search (Control Board) */}
      <section className="glass p-6 rounded-lg relative z-20 flex flex-col xl:flex-row xl:items-center justify-between gap-6 text-foreground">
        <div className="flex flex-col md:flex-row items-center gap-4 flex-grow max-w-3xl">
          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/45" />
            <input
              type="text"
              placeholder="Search by title or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded bg-background border border-secondary text-xs text-foreground placeholder-foreground/30 focus:outline-none focus:border-accent-cyan transition-colors"
            />
          </div>

          {/* Sector Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto no-scrollbar py-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-accent-cyan shrink-0 mr-1" />
            {sectors.map((sector) => (
              <button
                key={sector}
                onClick={() => setSelectedSector(sector)}
                className={`px-3.5 py-1.5 rounded text-[10px] uppercase tracking-wider border shrink-0 transition-all duration-300 ${
                  selectedSector === sector
                    ? 'bg-accent-cyan/15 border-accent-cyan text-accent-cyan shadow-[0_0_8px_rgba(232,163,61,0.2)]'
                    : 'bg-background border-secondary text-foreground/50 hover:text-foreground'
                }`}
              >
                {sector}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Compare Module */}
        <div className="flex flex-col sm:flex-row items-center gap-3 border-t xl:border-t-0 sm:pt-0 pt-4 border-secondary shrink-0">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-accent-cyan" />
            <span className="text-[10px] uppercase tracking-widest text-foreground/75">Compare:</span>
          </div>
          
          <select
            value={compA}
            onChange={(e) => setCompA(e.target.value)}
            className="px-3 py-2 rounded bg-background border border-secondary text-xs text-foreground/80 focus:outline-none focus:border-accent-cyan"
          >
            <option value="">Project A</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>{p.title}</option>
            ))}
          </select>

          <select
            value={compB}
            onChange={(e) => setCompB(e.target.value)}
            className="px-3 py-2 rounded bg-background border border-secondary text-xs text-foreground/80 focus:outline-none focus:border-accent-cyan"
          >
            <option value="">Project B</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>{p.title}</option>
            ))}
          </select>

          <button
            onClick={() => setIsComparing(true)}
            disabled={!compA || !compB || compA === compB}
            className="w-full sm:w-auto px-4 py-2 bg-accent-cyan text-black hover:bg-foreground hover:text-background transition-all disabled:opacity-30 disabled:hover:bg-accent-cyan disabled:hover:text-black rounded text-xs uppercase tracking-widest font-bold"
          >
            Compare
          </button>
        </div>
      </section>

      {/* Comparison Modal */}
      {isComparing && projectA && projectB && (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-md z-50 overflow-y-auto p-6 md:p-12 flex justify-center items-start">
          <div className="glass-premium rounded max-w-5xl w-full p-8 space-y-8 relative border border-secondary mt-12 text-foreground">
            <button
              onClick={() => setIsComparing(false)}
              className="absolute top-4 right-4 text-foreground/50 hover:text-foreground transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-2.5 text-accent-cyan border-b border-secondary pb-4">
              <Scale className="w-6 h-6" />
              <h2 className="text-xl font-bold uppercase tracking-widest text-foreground">Structural Project Comparison</h2>
            </div>

            <div className="grid grid-cols-3 gap-6 text-sm divide-x divide-secondary">
              <div className="space-y-6 pt-16 text-foreground/45 uppercase tracking-widest text-[10px] font-mono">
                <div>Location</div>
                <div>Sector</div>
                <div>Year</div>
                <div>Area Size</div>
                <div>Key Challenge</div>
                <div>Materials Used</div>
                <div>Structural Stats</div>
              </div>

              <div className="pl-6 space-y-6">
                <h3 className="text-lg font-bold text-accent-cyan uppercase tracking-tight">{projectA.title}</h3>
                <div className="text-xs text-foreground/80">{projectA.location}</div>
                <div className="text-xs text-foreground/80">{projectA.sector}</div>
                <div className="text-xs text-foreground/80">{projectA.year}</div>
                <div className="text-xs text-foreground/80 font-mono">{projectA.area}</div>
                <div className="text-xs text-foreground/60 font-light leading-relaxed">{projectA.challenges}</div>
                <div className="flex flex-wrap gap-1.5">
                  {projectA.materials.map((m, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-primary border border-secondary text-[9px] text-foreground/70">{m}</span>
                  ))}
                </div>
                <div className="space-y-2.5">
                  {projectA.stats.map((stat, i) => (
                    <div key={i} className="text-xs">
                      <span className="text-[10px] text-foreground/40 block">{stat.label}</span>
                      <span className="font-bold text-foreground font-mono">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pl-6 space-y-6">
                <h3 className="text-lg font-bold text-accent-blue uppercase tracking-tight">{projectB.title}</h3>
                <div className="text-xs text-foreground/80">{projectB.location}</div>
                <div className="text-xs text-foreground/80">{projectB.sector}</div>
                <div className="text-xs text-foreground/80">{projectB.year}</div>
                <div className="text-xs text-foreground/80 font-mono">{projectB.area}</div>
                <div className="text-xs text-foreground/60 font-light leading-relaxed">{projectB.challenges}</div>
                <div className="flex flex-wrap gap-1.5">
                  {projectB.materials.map((m, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-primary border border-secondary text-[9px] text-foreground/70">{m}</span>
                  ))}
                </div>
                <div className="space-y-2.5">
                  {projectB.stats.map((stat, i) => (
                    <div key={i} className="text-xs">
                      <span className="text-[10px] text-foreground/40 block">{stat.label}</span>
                      <span className="font-bold text-foreground font-mono">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-secondary">
              <button
                onClick={() => setIsComparing(false)}
                className="px-6 py-2.5 rounded bg-primary border border-secondary hover:bg-primary/80 transition-colors text-xs uppercase tracking-widest"
              >
                Close Comparison
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Projects List Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-background border border-secondary rounded overflow-hidden flex flex-col justify-between group hover:border-accent-cyan transition-all duration-500"
            >
              <div className="p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded text-[9px] uppercase tracking-wider bg-primary text-foreground border border-secondary font-mono">
                    {project.sector}
                  </span>
                  <span className="text-xs text-steel font-mono">{project.year}</span>
                </div>
                
                <h2 className="text-2xl font-bold tracking-tight text-foreground group-hover:text-accent-cyan transition-colors">
                  {project.title}
                </h2>
                <span className="text-xs text-steel block font-mono -mt-3">{project.location}</span>
                
                <p className="text-xs text-steel font-light leading-relaxed">
                  {project.description}
                </p>

                {/* Specs/Stats Grid */}
                <div className="grid grid-cols-2 gap-4 border-t border-secondary pt-6">
                  {project.stats.slice(0, 2).map((stat, idx) => (
                    <div key={idx}>
                      <span className="text-[10px] text-steel block uppercase tracking-wider font-light">{stat.label}</span>
                      <span className="text-sm font-bold text-foreground font-mono">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action bottom bar */}
              <div className="bg-primary/30 border-t border-secondary p-6 flex justify-between items-center group-hover:bg-accent-cyan/5 transition-all duration-500">
                <span className="text-xs text-steel group-hover:text-foreground transition-colors font-light">Inspect structural blueprints</span>
                <Link
                  href={`/projects/${project.id}`}
                  className="w-10 h-10 rounded bg-background group-hover:bg-accent-cyan group-hover:text-primary flex items-center justify-center border border-secondary transition-all duration-500"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-2 text-center text-steel py-16">
            No projects found matching the filter or search query.
          </div>
        )}
      </section>

      {/* Accomplishments section */}
      <section className="bg-primary border border-secondary text-foreground rounded-lg p-8 md:p-12 relative z-10 space-y-12 transition-colors duration-300">
        <div className="space-y-2">
          <span className="eyebrow">Experience To Be Trusted</span>
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-foreground">Our Accomplishments.</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-secondary border-t border-secondary pt-8">
          {accomplishments.map((acc, idx) => (
            <div key={idx} className="px-6 space-y-1 first:pl-0">
              <span className="text-2xl md:text-4xl font-bold font-mono text-accent-cyan block">{acc.n}</span>
              <span className="text-[10px] uppercase tracking-wider text-foreground/50 block font-light">{acc.l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Awards Section */}
      <section className="section-paper rounded-lg p-8 md:p-12 relative z-10 space-y-12 border border-secondary">
        <div className="space-y-2">
          <span className="eyebrow text-accent-blue">Sheet 02 — National Awards Winning Projects</span>
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            Recognised early, and often.
          </h2>
          <p className="max-w-2xl text-xs text-steel font-light">
            Multiple National Award-winning projects for prestigious organisations like INSDAG, IIT Bombay &amp; IIT Kharagpur — exposure that came early in our journey, and only sharpened the work since.
          </p>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {awardList.map((aw, idx) => (
            <div key={idx} className="bg-background border border-secondary p-6 rounded min-w-[200px] flex flex-col justify-between min-h-[140px] shadow-sm hover:border-accent-blue transition-colors">
              <span className="text-xs font-mono text-accent-cyan block font-bold">{aw.yr}</span>
              <h4 className="text-sm font-bold text-foreground uppercase">{aw.title}</h4>
              <span className="text-[10px] font-mono text-steel block mt-4">View project →</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
