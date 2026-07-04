'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, MapPin, Layers, RefreshCw, Calendar } from 'lucide-react';
import { projects } from '@/lib/data';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProjectDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const project = projects.find((p) => p.id === resolvedParams.id);

  // Before/After slider percentage state
  const [sliderPos, setSliderPos] = useState(50);
  const [activeLayer, setActiveLayer] = useState(0);

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h2 className="text-2xl font-bold">Project Not Found</h2>
        <Link href="/projects" className="text-accent-cyan hover:underline mt-4 inline-block">
          Return to Projects
        </Link>
      </div>
    );
  }

  // Handle Before/After dragging
  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const pos = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, pos)));
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-16">
      {/* Background grid overlay */}
      <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />

      {/* Back to Projects */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-foreground/60 hover:text-foreground transition-colors relative z-10"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Portfolio
      </Link>

      {/* Header Profile */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start relative z-10 pt-4">
        <div className="lg:col-span-2 space-y-4">
          <span className="px-2.5 py-0.5 rounded text-[9px] uppercase tracking-wider bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30 font-semibold inline-block font-mono">
            {project.sector}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-foreground">
            {project.title}
          </h1>
          <p className="text-sm text-accent-cyan tracking-wider font-light flex items-center gap-1.5">
            <MapPin className="w-4 h-4" />
            {project.location}
          </p>
          <p className="text-sm md:text-base text-foreground/75 font-light leading-relaxed pt-2">
            {project.description}
          </p>
        </div>

        {/* Structural Specs Card */}
        <div className="glass p-6 rounded-2xl border border-secondary space-y-6">
          <h3 className="text-xs uppercase tracking-widest text-foreground/45 font-semibold border-b border-secondary pb-2">
            Key Project Parameters
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-[10px] text-foreground/40 block uppercase tracking-wider font-light">Project Year</span>
              <span className="text-sm font-bold text-foreground font-mono">{project.year}</span>
            </div>
            <div>
              <span className="text-[10px] text-foreground/40 block uppercase tracking-wider font-light">Built Area</span>
              <span className="text-sm font-bold text-foreground font-mono">{project.area}</span>
            </div>
            {project.stats.map((stat, idx) => (
              <div key={idx}>
                <span className="text-[10px] text-foreground/40 block uppercase tracking-wider font-light">{stat.label}</span>
                <span className="text-sm font-bold text-foreground font-mono">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Tools: Before/After Slider & Blueprint Layers */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch relative z-10">
        
        {/* Left: Before/After site Transformation Slider */}
        <div className="glass p-6 rounded-2xl space-y-6 flex flex-col justify-between text-foreground">
          <div className="space-y-2">
            <h3 className="text-lg font-bold uppercase tracking-tight flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-accent-cyan" />
              Site Transformation
            </h3>
            <p className="text-xs text-foreground/50 font-light leading-relaxed">
              Drag the center slider to compare the site state (Before: CAD drafting / After: structural implementation).
            </p>
          </div>

          <div
            className="relative w-full h-[280px] md:h-[350px] rounded-xl overflow-hidden cursor-ew-resize select-none border border-secondary"
            onMouseMove={handleSliderMove}
            onTouchMove={handleSliderMove}
          >
            {/* Before state (blueprint grid background with line drawings) */}
            <div className="absolute inset-0 bg-primary blueprint-grid flex flex-col items-center justify-center p-6 text-center">
              <div className="w-20 h-20 rounded-full border border-dashed border-accent-cyan/40 flex items-center justify-center text-accent-cyan opacity-40 animate-spin" style={{ animationDuration: '30s' }}>
                <Layers className="w-8 h-8" />
              </div>
              <span className="text-xs uppercase tracking-widest text-accent-cyan/70 font-mono mt-4">STABILIZATION MODELING</span>
              <span className="text-[10px] text-foreground/40 font-mono mt-1">CAD REF: DEYAN-ENG-DRAWING-D1</span>
            </div>

            {/* After state (Solid theme visual representations with specs overlay) */}
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-br from-secondary via-primary to-secondary flex flex-col items-center justify-center p-6 text-center overflow-hidden border-r border-accent-cyan"
              style={{ width: `${sliderPos}%` }}
            >
              <div className="w-full min-w-[280px] md:min-w-[400px] flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-accent-cyan/10 flex items-center justify-center text-accent-cyan border border-accent-cyan/30 shadow-[0_0_15px_rgba(232,163,61,0.25)]">
                  <Layers className="w-8 h-8" />
                </div>
                <span className="text-xs uppercase tracking-widest text-foreground font-mono mt-4 font-bold">STRUCTURAL REALIZATION</span>
                <span className="text-[10px] text-accent-cyan font-mono mt-1">QUALITY COLLAR RETROFITTING</span>
              </div>
            </div>

            {/* Drag Handle Indicator */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-accent-cyan pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-primary border-2 border-accent-cyan flex items-center justify-center text-[10px] text-accent-cyan shadow-[0_0_8px_rgba(232,163,61,0.4)]">
                ↔
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive CAD Blueprint Layer Viewer */}
        <div className="glass p-6 rounded-2xl space-y-6 flex flex-col justify-between text-foreground">
          <div className="space-y-2">
            <h3 className="text-lg font-bold uppercase tracking-tight flex items-center gap-2">
              <Layers className="w-5 h-5 text-accent-cyan" />
              CAD Drawing Layers
            </h3>
            <p className="text-xs text-foreground/50 font-light leading-relaxed">
              Toggle specific structural detail drawing sheets computed by our engineers.
            </p>
          </div>

          {/* Layer Selector Buttons */}
          <div className="flex flex-wrap gap-2">
            {project.blueprints.map((layer, idx) => (
              <button
                key={idx}
                onClick={() => setActiveLayer(idx)}
                className={`px-3 py-1.5 rounded text-[10px] uppercase tracking-widest border transition-all duration-300 ${
                  activeLayer === idx
                    ? 'bg-accent-cyan/15 border-accent-cyan text-accent-cyan shadow-[0_0_8px_rgba(232,163,61,0.2)]'
                    : 'bg-primary/50 border border-secondary text-foreground/50 hover:text-foreground'
                }`}
              >
                {layer.layerName}
              </button>
            ))}
          </div>

          {/* Blueprint SVG Display Screen */}
          <div className="relative w-full h-[220px] rounded-xl bg-primary/30 border border-secondary blueprint-grid flex items-center justify-center p-4">
            <div className="absolute inset-0 blueprint-grid-fine opacity-20 pointer-events-none" />
            
            {/* Draw SVG from Path */}
            <svg viewBox="0 0 100 100" className="w-44 h-44 text-accent-cyan stroke-current stroke-[0.8] fill-none">
              <path d={project.blueprints[activeLayer]?.svgPath} strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            {/* Technical stats watermark */}
            <div className="absolute bottom-2 left-3 text-[8px] font-mono text-foreground/25 select-none">
              SHEET_SCALE: 1:100 | METRIC: MM | LAYER: {project.blueprints[activeLayer]?.layerName.toUpperCase()}
            </div>
          </div>

          {/* Layer description */}
          <div className="border-t border-secondary pt-4 text-xs text-foreground/60 font-light leading-relaxed">
            {project.blueprints[activeLayer]?.description}
          </div>
        </div>
      </section>

      {/* Case Study breakdown (Challenge, Solution, Materials, Achievements) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10 border-t border-secondary pt-12">
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-bold uppercase tracking-tight text-foreground">The Challenge</h3>
            <p className="text-xs text-foreground/60 leading-relaxed font-light">{project.challenges}</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold uppercase tracking-tight text-foreground">The Engineering Solution</h3>
            <p className="text-xs text-foreground/60 leading-relaxed font-light">{project.solutions}</p>
          </div>
        </div>

        <div className="glass p-8 rounded-2xl space-y-6 border border-secondary text-foreground">
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-accent-cyan font-bold">Key Materials Specs</h4>
            <div className="flex flex-wrap gap-2">
              {project.materials.map((mat, idx) => (
                <span key={idx} className="px-3 py-1 bg-primary/50 border border-secondary rounded text-xs text-foreground/80 font-mono">
                  {mat}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3 border-t border-secondary pt-6">
            <h4 className="text-xs uppercase tracking-widest text-accent-cyan font-bold">Key Project Milestones</h4>
            <div className="space-y-3">
              {project.timeline.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs">
                  <Calendar className="w-3.5 h-3.5 text-accent-blue" />
                  <span className={`font-mono text-[11px] ${item.status === 'completed' ? 'text-foreground/45 line-through' : 'text-foreground'}`}>
                    {item.date}: {item.phase}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Download specs center */}
      <section className="glass-premium p-8 rounded-2xl border border-secondary flex flex-col md:flex-row items-center justify-between gap-8 relative z-10 text-foreground">
        <div className="space-y-2">
          <h3 className="text-xl font-bold uppercase tracking-tight text-foreground">Technical Documentation Center</h3>
          <p className="text-xs text-foreground/50 max-w-lg font-light leading-relaxed">
            Download certified PDF specification sheets, concrete stability logs, and detailed structural drawings for our projects.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <button
            onClick={() => alert('Downloading: Structural Load Analysis Certificate (Mock)')}
            className="flex items-center justify-center gap-2 px-5 py-3 border border-secondary hover:border-accent-cyan rounded-lg text-xs uppercase tracking-widest bg-primary/20 hover:bg-accent-cyan/15 text-foreground/80 hover:text-accent-cyan transition-all"
          >
            <Download className="w-4 h-4" />
            Load Certificate
          </button>
          <button
            onClick={() => alert('Downloading: Detailed BIM Drawing Sheet (Mock)')}
            className="flex items-center justify-center gap-2 px-5 py-3 border border-secondary hover:border-accent-cyan rounded-lg text-xs uppercase tracking-widest bg-primary/20 hover:bg-accent-cyan/15 text-foreground/80 hover:text-accent-cyan transition-all"
          >
            <Download className="w-4 h-4" />
            Drawing Sheet
          </button>
        </div>
      </section>
    </div>
  );
}
