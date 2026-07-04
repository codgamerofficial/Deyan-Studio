'use client';

import { useState } from 'react';
import { Layers, X, Calendar, MapPin, Maximize2, Sparkles, HardHat, Sliders, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  area: string;
  location: string;
  description: string;
  challenge: string;
  solution: string;
  materials: string[];
  specs: { label: string; value: string }[];
}

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);

  // Interior Shader / Customizer States
  const [selectedSpace, setSelectedSpace] = useState<'lounge' | 'kitchen' | 'office'>('lounge');
  const [wallFinish, setWallFinish] = useState<'teak' | 'graphite' | 'cement'>('teak');
  const [lightingTemp, setLightingTemp] = useState<'2700k' | '4000k' | '6000k'>('2700k');
  const [accentMetal, setAccentMetal] = useState<'gold' | 'black' | 'chrome'>('gold');

  const categories = ['All', 'Residential', 'Commercial', 'Modular Kitchen & Wardrobe', 'Hospitality & Retail'];

  // Calculations for custom space shader
  const getShaderStats = () => {
    let costMultiplier = 1.0;
    let acousticNRC = 0.50;
    let reflectance = '35%';

    // Wall finish impact
    if (wallFinish === 'teak') {
      costMultiplier += 0.25;
      acousticNRC += 0.15;
      reflectance = '28%';
    } else if (wallFinish === 'graphite') {
      costMultiplier += 0.15;
      acousticNRC += 0.05;
      reflectance = '12%';
    } else if (wallFinish === 'cement') {
      costMultiplier += 0.05;
      acousticNRC -= 0.10;
      reflectance = '45%';
    }

    // Metal accent impact
    if (accentMetal === 'gold') costMultiplier += 0.08;
    if (accentMetal === 'chrome') costMultiplier += 0.03;

    // Lighting temp impact
    const luxRating = lightingTemp === '6000k' ? '450 lm' : lightingTemp === '4000k' ? '400 lm' : '320 lm';

    const baseSqFtCost = selectedSpace === 'kitchen' ? 2200 : selectedSpace === 'office' ? 1400 : 1800;
    const computedCost = Math.round(baseSqFtCost * costMultiplier);

    return {
      cost: computedCost,
      nrc: acousticNRC.toFixed(2),
      reflectance,
      lux: luxRating
    };
  };

  const shaderStats = getShaderStats();

  const portfolioItems: PortfolioItem[] = [
    {
      id: 'INT-01',
      title: 'Minimalist Zen Living Lounge',
      category: 'Residential',
      area: '850 sq.ft',
      location: 'Kolkata, WB',
      description: 'A serene living room environment focusing on clean geometry, soft lighting, and natural materials.',
      challenge: 'Balancing a high-traffic family area with low-clutter aesthetics and sound dampening on concrete subfloors.',
      solution: 'Installed floating sound-dampening sublayers with matte teak wood veneers, indirect warm cove lighting, and acoustic wall panels.',
      materials: ['Teak Wood Veneer', 'Acoustic Felt Baffles', 'Microcement Screed', 'Indirect Cove LEDs'],
      specs: [
        { label: 'Seating Capacity', value: '8 Adults' },
        { label: 'Lighting Temp', value: '2700K Warm' },
        { label: 'Sound Rating', value: 'NRC 0.65' }
      ]
    },
    {
      id: 'INT-02',
      title: 'Neo-Classical Master Chamber',
      category: 'Residential',
      area: '420 sq.ft',
      location: 'Contai, WB',
      description: 'Elegant master bedroom combining traditional wall mouldings with modern architectural lighting schemes.',
      challenge: 'Restricted ceiling clearance limiting standard gypsum drop-ceilings for HVAC and profile illumination.',
      solution: 'Designed ultra-slim perimeter drop steps wrapping around classical cornices, hiding indirect safety-amber highlights.',
      materials: ['Polyurethane Mouldings', 'Gypsum Boards', 'Statuary Marble', 'Fluted Charcoal Panels'],
      specs: [
        { label: 'Bed Size', value: 'King Size Pro' },
        { label: 'HVAC Integration', value: 'Slim-duct VRF' },
        { label: 'Wardrobe Height', value: '9.5 Feet' }
      ]
    },
    {
      id: 'INT-03',
      title: 'Open-Plan Tech Headquarters',
      category: 'Commercial',
      area: '4,200 sq.ft',
      location: 'Salt Lake Sector V, Kolkata',
      description: 'Modern collaborative workplace with hot-desking, acoustic zones, and integrated technology setups.',
      challenge: 'Managing high ambient decibels and cabling routes across a fully open slab space without floor trenches.',
      solution: 'Implemented suspended mesh ceiling panels wrapping main structural trays, routing electrical runs down architectural columns.',
      materials: ['Expanded Metal Mesh', 'Recycled PET Acoustics', 'Anti-static Carpet Tiles', 'Linear LED Extrusions'],
      specs: [
        { label: 'Workstations', value: '45 Seats' },
        { label: 'Average Lux', value: '400 lm/sq.m' },
        { label: 'Cabling Trays', value: 'Cat-6A Overhead' }
      ]
    },
    {
      id: 'INT-04',
      title: 'Graphite Anti-Fingerprint Kitchen',
      category: 'Modular Kitchen & Wardrobe',
      area: '210 sq.ft',
      location: 'Bhubaneswar, Odisha',
      description: 'High-end modular kitchen workspace utilizing nanotechnology surface finishes and gold accents.',
      challenge: 'Optimizing work triangles and corner accessibility in an awkward L-shaped layout with structural columns.',
      solution: 'Integrated custom tandem pull-out pantries and high-capacity space corners around column extensions.',
      materials: ['Fenix NTM Graphite', 'Quartz Countertops', 'Brass Profile Handles', 'BLUM Tandembox'],
      specs: [
        { label: 'Hardware Lifecycle', value: '200k Cycles' },
        { label: 'Counter Height', value: '860 mm' },
        { label: 'Appliances', value: 'Fully Built-in' }
      ]
    },
    {
      id: 'INT-05',
      title: 'Industrial Rebar Bistro & Café',
      category: 'Hospitality & Retail',
      area: '1,100 sq.ft',
      location: 'Patia, Bhubaneswar',
      description: 'Chic urban coffee shop celebrating construction elements: raw rebar rails, concrete tables, and exposed beams.',
      challenge: 'Preventing concrete surfaces from dusting or absorbing oils while maintaining a fully raw, non-glossy industrial look.',
      solution: 'Sealed concrete with penetrating food-safe silane-siloxane matte sealers, structural steel elements finished with rust-inhibiting seal.',
      materials: ['Exposed Rebar', 'Cast Concrete Counter', 'Polished Steel Mesh', 'Edison Filament Lamps'],
      specs: [
        { label: 'Seating Capacity', value: '34 Covers' },
        { label: 'Finishing Sealer', value: 'Matte Siloxane' },
        { label: 'Exhaust Rate', value: '1800 CFM' }
      ]
    },
    {
      id: 'INT-06',
      title: 'Scandinavian Birch Playroom',
      category: 'Residential',
      area: '280 sq.ft',
      location: 'Kharagpur, WB',
      description: 'Luminous children\'s playroom focusing on non-toxic materials, modular toy crates, and rounded safety edges.',
      challenge: 'Creating dual-level loft beds that guarantee structural safety under active loads without wall-anchors on weak partitions.',
      solution: 'Built a self-supporting structural birch plywood portal frame distributing loading loads to structural columns.',
      materials: ['Baltic Birch Plywood', 'VOC-free Waterborne Stain', 'Cork Flooring', 'Cotton Canvas Nets'],
      specs: [
        { label: 'Safety Factor', value: '1.8x Overload' },
        { label: 'Formaldehyde', value: 'E0 Standard' },
        { label: 'Weight Limit', value: '180 kg' }
      ]
    },
    {
      id: 'INT-07',
      title: 'Executive Smart Boardroom',
      category: 'Commercial',
      area: '540 sq.ft',
      location: 'Bhubaneswar, Odisha',
      description: 'High-end conferencing room featuring acoustical ceiling clouds, smart glass panels, and solid teak details.',
      challenge: 'Ensuring absolute vocal clarity for video conferences under reverberations caused by parallel glass walls.',
      solution: 'Installed angled fabric acoustic panels along walls and wrapped drop ceilings with micro-perforated wood baffles.',
      materials: ['Solid Teak Wood', 'Micro-perforated Panels', 'Switchable Smart Glass', 'Wool Felt Walls'],
      specs: [
        { label: 'Reverb Time (RT60)', value: '0.38 seconds' },
        { label: 'Glass State Time', value: '< 100 ms' },
        { label: 'MIC Coverage', value: '16-channel Array' }
      ]
    },
    {
      id: 'INT-08',
      title: 'Minimalist Walk-In Dressing Wardrobe',
      category: 'Modular Kitchen & Wardrobe',
      area: '180 sq.ft',
      location: 'Kolkata, WB',
      description: 'Sleek dressing sanctuary with floor-to-ceiling smoked glass doors and warm LED profile shelves.',
      challenge: 'Ensuring dust-proof storage closures while maintaining visual transparency across floating hangers.',
      solution: 'Engineered custom magnetic dust-seals integrated into black anodized aluminum glass frame tracks.',
      materials: ['Smoked Tempered Glass', 'Anodized Aluminum', 'Warm LED strips', 'Suede Drawer Inlays'],
      specs: [
        { label: 'LED Lifespan', value: '50k Hours' },
        { label: 'Glass Thickness', value: '6 mm Temper' },
        { label: 'Sensors', value: 'PIR Motion Triggers' }
      ]
    },
    {
      id: 'INT-09',
      title: 'Safety-Amber Wellness Spa',
      category: 'Hospitality & Retail',
      area: '1,600 sq.ft',
      location: 'Salt Lake, Kolkata',
      description: 'Premium massage and bath facility designed around wet-room seal standards and indirect copper cove details.',
      challenge: 'Managing constant 90%+ humidity conditions without mold formation or damage to indirect lighting tracks.',
      solution: 'Used marine-grade epoxy grouts, cementitious moisture-barrier wall treatments, and fully waterproof IP68 LED strips.',
      materials: ['Natural Slate Stone', 'IP68 Waterproof LEDs', 'Waterproof Grout', 'Cedar Wood Panels'],
      specs: [
        { label: 'Waterproof Rating', value: 'IP68 Lighting' },
        { label: 'Humidity Limit', value: '95% Continuous' },
        { label: 'Ventilation Air', value: '8 ACH' }
      ]
    }
  ];

  const filteredItems = portfolioItems.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  );

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-24">
      {/* Blueprint background grid */}
      <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />

      {/* Hero Header */}
      <div className="space-y-6 pt-8 relative z-10">
        <span className="text-[10px] tracking-[0.3em] text-accent-cyan uppercase font-semibold">Gallery</span>
        <h1 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-foreground">
          Interior Architecture
        </h1>
        <p className="max-w-2xl text-sm md:text-base text-steel font-light leading-relaxed">
          Explore filterable design case studies across residential, commercial, and modular wardrobe installments drafted and implemented by Deyan Studio.
        </p>
      </div>

      {/* 🚀 NEW: INTERACTIVE MATERIAL & LIGHTING PLANNER (BIM SHADER) */}
      <section className="glass p-6 md:p-8 rounded-2xl border border-secondary relative z-20 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-secondary pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-accent-cyan">
              <Sliders className="w-5 h-5" />
              <span className="text-[10px] font-mono uppercase tracking-widest font-bold">Fig. 02 / Real-time BIM Shader</span>
            </div>
            <h2 className="text-xl font-bold uppercase text-foreground">Interior Space Planner &amp; Estimator</h2>
            <p className="text-xs text-steel font-light">
              Experiment with lighting temperatures, wall finishes, and metal trims to preview acoustic and cost fluctuations.
            </p>
          </div>
          
          {/* Space Selector */}
          <div className="flex gap-2">
            {(['lounge', 'kitchen', 'office'] as const).map((space) => (
              <button
                key={space}
                onClick={() => setSelectedSpace(space)}
                className={`px-3 py-1.5 rounded text-[9px] uppercase tracking-wider font-mono transition-all ${
                  selectedSpace === space
                    ? 'bg-accent-cyan text-black font-bold'
                    : 'bg-primary/50 text-foreground/60 hover:text-foreground'
                }`}
              >
                {space} Lounge
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
          
          {/* Controls Column (2/5) */}
          <div className="lg:col-span-2 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              
              {/* Wall finish */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-steel block font-bold">1. Wall Cladding Finish</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setWallFinish('teak')}
                    className={`py-2 px-2.5 rounded text-[10px] border transition-all ${
                      wallFinish === 'teak' ? 'border-accent-cyan text-accent-cyan bg-accent-cyan/5' : 'border-secondary text-foreground/60'
                    }`}
                  >
                    Solid Teak
                  </button>
                  <button
                    onClick={() => setWallFinish('graphite')}
                    className={`py-2 px-2.5 rounded text-[10px] border transition-all ${
                      wallFinish === 'graphite' ? 'border-accent-cyan text-accent-cyan bg-accent-cyan/5' : 'border-secondary text-foreground/60'
                    }`}
                  >
                    Matte Graphite
                  </button>
                  <button
                    onClick={() => setWallFinish('cement')}
                    className={`py-2 px-2.5 rounded text-[10px] border transition-all ${
                      wallFinish === 'cement' ? 'border-accent-cyan text-accent-cyan bg-accent-cyan/5' : 'border-secondary text-foreground/60'
                    }`}
                  >
                    Microcement
                  </button>
                </div>
              </div>

              {/* Lighting temp */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-steel block font-bold">2. Luminaire Temperature</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setLightingTemp('2700k')}
                    className={`py-2 px-2.5 rounded text-[10px] border transition-all ${
                      lightingTemp === '2700k' ? 'border-accent-cyan text-accent-cyan bg-accent-cyan/5' : 'border-secondary text-foreground/60'
                    }`}
                  >
                    2700K (Warm)
                  </button>
                  <button
                    onClick={() => setLightingTemp('4000k')}
                    className={`py-2 px-2.5 rounded text-[10px] border transition-all ${
                      lightingTemp === '4000k' ? 'border-accent-cyan text-accent-cyan bg-accent-cyan/5' : 'border-secondary text-foreground/60'
                    }`}
                  >
                    4000K (Natural)
                  </button>
                  <button
                    onClick={() => setLightingTemp('6000k')}
                    className={`py-2 px-2.5 rounded text-[10px] border transition-all ${
                      lightingTemp === '6000k' ? 'border-accent-cyan text-accent-cyan bg-accent-cyan/5' : 'border-secondary text-foreground/60'
                    }`}
                  >
                    6000K (Cool)
                  </button>
                </div>
              </div>

              {/* Metal accents */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-steel block font-bold">3. Hardware Accents</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setAccentMetal('gold')}
                    className={`py-2 px-2.5 rounded text-[10px] border transition-all ${
                      accentMetal === 'gold' ? 'border-accent-cyan text-accent-cyan bg-accent-cyan/5' : 'border-secondary text-foreground/60'
                    }`}
                  >
                    Brushed Gold
                  </button>
                  <button
                    onClick={() => setAccentMetal('black')}
                    className={`py-2 px-2.5 rounded text-[10px] border transition-all ${
                      accentMetal === 'black' ? 'border-accent-cyan text-accent-cyan bg-accent-cyan/5' : 'border-secondary text-foreground/60'
                    }`}
                  >
                    Matte Black
                  </button>
                  <button
                    onClick={() => setAccentMetal('chrome')}
                    className={`py-2 px-2.5 rounded text-[10px] border transition-all ${
                      accentMetal === 'chrome' ? 'border-accent-cyan text-accent-cyan bg-accent-cyan/5' : 'border-secondary text-foreground/60'
                    }`}
                  >
                    Polished Chrome
                  </button>
                </div>
              </div>

            </div>

            {/* Calculations Index */}
            <div className="bg-primary/50 border border-secondary p-4 rounded-xl space-y-2 font-mono text-[10px]">
              <div className="flex justify-between items-center text-steel uppercase">
                <span>Space Area</span>
                <span>Std. 1 Sq.Ft Index</span>
              </div>
              <div className="flex justify-between items-center text-xs font-bold text-foreground">
                <span>ESTIMATED RATE</span>
                <span className="text-accent-cyan">₹{shaderStats.cost} / sq.ft</span>
              </div>
            </div>

          </div>

          {/* Visual Interactive Screen Column (3/5) */}
          <div className="lg:col-span-3 bg-[#0C121E] border border-secondary rounded-xl p-6 flex flex-col justify-between overflow-hidden relative min-h-[300px] text-white">
            
            {/* Color Overlay shader simulation */}
            <div 
              className="absolute inset-0 opacity-15 pointer-events-none transition-all duration-500"
              style={{
                backgroundColor: lightingTemp === '2700k' ? '#E8A33D' : lightingTemp === '4000k' ? '#F5F5F0' : '#00C8FF',
                mixBlendMode: 'screen'
              }}
            />

            {/* Grid overlay */}
            <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />

            <div className="flex justify-between items-center text-[8px] font-mono text-white/40 uppercase tracking-widest relative z-10">
              <span>BIM Vetting Terminal</span>
              <span>RENDER: DYNAMIC_LAYOUT_A</span>
            </div>

            {/* Simulated interactive space geometry */}
            <div className="grow w-full flex items-center justify-center relative my-4 min-h-[160px]">
              <svg viewBox="0 0 100 60" className="w-full max-w-[320px] stroke-current stroke-[0.8] fill-none transition-colors duration-500"
                style={{
                  color: wallFinish === 'teak' ? '#D97706' : wallFinish === 'graphite' ? '#4B5563' : '#9CA3AF'
                }}
              >
                {/* Ceiling profile */}
                <path d="M 5 5 L 95 5 M 10 10 L 90 10 M 15 15 L 85 15" strokeDasharray="1,2" />
                {/* Main space walls & columns */}
                <path d="M 5 5 L 5 55 L 95 55 L 95 5" />
                <path d="M 25 15 L 25 55 M 75 15 L 75 55" />
                
                {/* Structural nodes in gold/black/chrome */}
                <circle cx="25" cy="15" r="2.5" className="transition-all duration-300"
                  style={{
                    fill: accentMetal === 'gold' ? '#FBBF24' : accentMetal === 'black' ? '#1F2937' : '#E5E7EB',
                    stroke: accentMetal === 'gold' ? '#FBBF24' : accentMetal === 'black' ? '#1F2937' : '#E5E7EB'
                  }}
                />
                <circle cx="75" cy="15" r="2.5" className="transition-all duration-300"
                  style={{
                    fill: accentMetal === 'gold' ? '#FBBF24' : accentMetal === 'black' ? '#1F2937' : '#E5E7EB',
                    stroke: accentMetal === 'gold' ? '#FBBF24' : accentMetal === 'black' ? '#1F2937' : '#E5E7EB'
                  }}
                />
                
                {/* Floor grids */}
                <path d="M 5 55 L 25 45 L 75 45 L 95 55" />
              </svg>
            </div>

            {/* Spec readout details */}
            <div className="grid grid-cols-3 divide-x divide-white/10 text-center relative z-10 bg-black/40 border border-white/5 p-3 rounded-lg font-mono text-[9px] text-white/70">
              <div>
                <span className="block text-[7px] uppercase text-white/40">Acoustics</span>
                <span className="font-bold text-accent-cyan">NRC {shaderStats.nrc}</span>
              </div>
              <div>
                <span className="block text-[7px] uppercase text-white/40">Light Level</span>
                <span className="font-bold text-white">{shaderStats.lux}</span>
              </div>
              <div>
                <span className="block text-[7px] uppercase text-white/40">Reflectance</span>
                <span className="font-bold text-white">{shaderStats.reflectance}</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Category Filter Controls */}
      <div className="flex flex-wrap items-center gap-2 relative z-20 border-y border-secondary py-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded text-[10px] uppercase tracking-wider font-mono transition-all duration-300 ${
              selectedCategory === cat
                ? 'bg-accent-cyan/15 border border-accent-cyan text-accent-cyan shadow-[0_0_8px_rgba(232,163,61,0.2)]'
                : 'bg-primary/50 border border-secondary text-foreground/60 hover:text-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveItem(item)}
            className="bg-background border border-secondary rounded overflow-hidden flex flex-col justify-between group hover:border-accent-cyan cursor-pointer transition-all duration-500"
          >
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-center text-[10px] font-mono text-steel">
                <span>{item.id}</span>
                <span className="px-2 py-0.5 rounded bg-primary text-foreground border border-secondary">
                  {item.category}
                </span>
              </div>

              {/* Photo Mockup drafting plate */}
              <div className="w-full aspect-[4/3] bg-primary/40 border border-dashed border-secondary rounded flex flex-col items-center justify-center p-4 relative group-hover:border-accent-cyan/50 transition-colors">
                <div className="absolute inset-0 blueprint-grid-fine opacity-20" />
                <Sparkles className="w-6 h-6 text-accent-cyan opacity-40 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-mono text-steel mt-3 uppercase tracking-wider">Blueprint Layout Plate</span>
                <span className="text-[8px] font-mono text-steel/40 mt-1">{item.area} // {item.location}</span>
                
                <div className="absolute top-2 right-2 w-6 h-6 rounded bg-background border border-secondary flex items-center justify-center text-steel group-hover:text-accent-cyan transition-colors">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="space-y-1 pt-2">
                <h3 className="text-base font-bold text-foreground group-hover:text-accent-cyan transition-colors uppercase tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-steel font-mono">{item.location} // {item.area}</p>
              </div>

              <p className="text-xs text-steel font-light leading-relaxed line-clamp-2">
                {item.description}
              </p>
            </div>

            <div className="bg-primary/20 border-t border-secondary p-4 flex justify-between items-center group-hover:bg-accent-cyan/5 transition-colors">
              <span className="text-[9px] font-mono text-steel uppercase tracking-wider">Inspect specifications</span>
              <span className="text-[10px] font-mono text-accent-cyan uppercase font-bold group-hover:underline">Blueprints →</span>
            </div>
          </div>
        ))}
      </div>

      {/* Portfolio Item Detail Modal */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 bg-background/95 backdrop-blur-md z-50 overflow-y-auto p-6 md:p-12 flex justify-center items-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-premium rounded max-w-4xl w-full p-8 space-y-8 relative border border-secondary mt-12 text-foreground"
            >
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 text-foreground/50 hover:text-foreground transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Title Header */}
              <div className="space-y-2 border-b border-secondary pb-4">
                <span className="text-[10px] font-mono text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/30 px-2 py-0.5 rounded uppercase">
                  {activeItem.category} // {activeItem.id}
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold uppercase tracking-tight">{activeItem.title}</h2>
                <div className="flex items-center gap-4 text-xs text-steel font-mono">
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-accent-blue" /> {activeItem.location}</span>
                  <span>Built Area: {activeItem.area}</span>
                </div>
              </div>

              {/* Grid content split */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
                
                {/* Left: Challenge and solution (3/5) */}
                <div className="md:col-span-3 space-y-6">
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold uppercase tracking-tight text-accent-cyan">Design Challenge</h4>
                    <p className="text-xs text-steel leading-relaxed font-light">{activeItem.challenge}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold uppercase tracking-tight text-accent-cyan">Engineering Solution</h4>
                    <p className="text-xs text-steel leading-relaxed font-light">{activeItem.solution}</p>
                  </div>

                  {/* Materials list */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs uppercase tracking-widest text-foreground font-bold">Materials Employed</h4>
                    <div className="flex flex-wrap gap-2">
                      {activeItem.materials.map((m, idx) => (
                        <span key={idx} className="px-2.5 py-1 bg-primary/60 border border-secondary rounded text-[10px] text-foreground/80 font-mono">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Technical specifications sheet (2/5) */}
                <div className="md:col-span-2 bg-primary/40 border border-secondary p-6 rounded-xl space-y-6">
                  <h4 className="text-xs uppercase tracking-widest text-foreground/55 font-mono border-b border-secondary pb-2">
                    Spec Sheets Index
                  </h4>

                  <div className="space-y-4">
                    {activeItem.specs.map((spec, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs">
                        <span className="text-foreground/50 font-light">{spec.label}</span>
                        <span className="font-bold text-foreground font-mono">{spec.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-secondary pt-4 text-center">
                    <div className="stamp border-accent-cyan text-accent-cyan mx-auto text-[9px] w-20 h-20">
                      DESIGNED<br />APPROVED
                    </div>
                  </div>
                </div>

              </div>

              {/* Action Close */}
              <div className="flex justify-end pt-4 border-t border-secondary">
                <button
                  onClick={() => setActiveItem(null)}
                  className="px-6 py-2.5 rounded bg-primary border border-secondary hover:bg-primary/80 transition-colors text-xs uppercase tracking-widest font-bold"
                >
                  Close Blueprint
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
