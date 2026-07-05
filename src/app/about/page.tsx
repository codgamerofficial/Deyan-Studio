'use client';

import Link from 'next/link';
import { Target, Users, Landmark, FileText, ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const leadership = [
    {
      name: 'Debarshi Sahoo',
      role: 'Director & Structural Consultant',
      credentials: 'M.Tech (Structure), KIIT',
      bio: 'Leads the company with a strong background in building consultancy and structural design. Formerly Assistant Teacher at KIIT University, Sahoo worked on the NHAI bridge construction project and the NPCIL nuclear power plant project under Gammon India Ltd.'
    },
    {
      name: 'Debdatta Chakraborty',
      role: 'Director & Design Consultant',
      credentials: 'B.Tech (Civil), KIIT',
      bio: 'Affiliated Member of the American Society of Civil Engineers. Autodesk-certified drafting engineer specializing in Green Building Design and Vaastu consultations.'
    },
    {
      name: 'Soham De',
      role: 'Civil Consultant',
      credentials: 'B.Tech (Civil), KIIT',
      bio: 'Former Secretary, ASCE KIIT Student Chapter, specializing in structural analysis, design, and structural stability reviews across Kolkata, Bhubaneswar, and Kanthi.'
    },
    {
      name: 'Sayan Dey',
      role: 'PMC Consultant',
      credentials: 'B.Tech (Civil), KIIT & MBA (Construction), JNU',
      bio: 'Leads the Project Management Division. Over 5 years of heavy infrastructure and residential project coordination across Ashiana, Livspace, and Cushman & Wakefield.'
    }
  ];

  const milestones = [
    { year: '2019', title: 'Foundation', desc: 'Deyan Studio founded as an innovation and structural research collective.' },
    { year: '2020', title: 'IIT Bombay Techfest Award', desc: 'Won 2nd place nationally for innovative modular steel truss bridge design.' },
    { year: '2022', title: 'Incorporation', desc: 'Registered as a Private Limited Company expanding operations in West Bengal and Odisha.' },
    { year: '2023', title: 'INSDAG Recognition', desc: 'Ranked 3rd in India for steel-intensive Archery Academy with Hostels design.' },
    { year: '2024', title: 'Heavy Infrastructure Vetting', desc: 'Assigned key design consultancy roles for IOCL Paradip foundations and NH-57 pier collar extensions.' }
  ];

  return (
    <div className="relative w-full overflow-hidden">
      {/* Background blueprint grid overlay */}
      <div className="absolute inset-0 blueprint-grid opacity-[0.03] pointer-events-none" />

      {/* Hero Header */}
      <section className="pt-20 pb-16 px-6 md:px-12 max-w-7xl mx-auto border-b border-secondary/50">
        <div className="space-y-6 max-w-4xl">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="eyebrow"
          >
            Sheet 02 — Corporate Identity
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-7xl font-light uppercase tracking-tight text-foreground"
          >
            Spanning <span className="font-serif-luxury italic text-accent-cyan normal-case">architecture</span> and structural integrity.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-sm md:text-base text-foreground/75 font-light leading-relaxed max-w-2xl"
          >
            Our journey started in 2019 with five young, versatile entrepreneurs — since then we've grown into a full building-consultancy practice backed by working professionals, industrial experts, and veteran academicians.
          </motion.p>
        </div>
      </section>

      {/* Brief History & Core Qualifications Grid */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left column (7/12) */}
        <div className="lg:col-span-7 space-y-6">
          <span className="eyebrow">Fig. 04 / History Summary</span>
          <h2 className="text-3xl font-light text-foreground uppercase tracking-tight">
            Built on economic, aggressive engineering.
          </h2>
          <p className="text-xs text-foreground/70 leading-relaxed font-light">
            Deyan Studio coordinates Design, Engineering, Supervision &amp; PMC Services across multiple sectors in India. Backed by parallel expertise in both RCC and Steel Design, we've successfully completed national award-winning designs for prestigious organisations like INSDAG, IIT Bombay &amp; IIT Kharagpur.
          </p>
          <p className="text-xs text-foreground/70 leading-relaxed font-light">
            We are motivated by one vision: becoming India's leading structural and interior architecture design studio, merging efficient, sustainable engineering models with a rapid-growth mindset.
          </p>
        </div>

        {/* Right column (5/12) */}
        <div className="lg:col-span-5 bg-primary/40 border border-secondary p-8 rounded-none space-y-6">
          <span className="text-[10px] font-mono text-accent-cyan uppercase tracking-widest block font-bold">Key Benchmarks</span>
          <ul className="space-y-6 text-xs font-light">
            <li className="space-y-1">
              <span className="text-accent-cyan font-mono font-bold block text-sm">01 // Full-fledged Architecture</span>
              <span className="text-foreground/75 block">Comprehensive architectural planning and structural vetting coordinates in-house.</span>
            </li>
            <li className="space-y-1">
              <span className="text-accent-cyan font-mono font-bold block text-sm">02 // Certified Operations</span>
              <span className="text-foreground/75 block">Autodesk-certified draftsmen, Green Building experts, and ASCE chapter members.</span>
            </li>
            <li className="space-y-1">
              <span className="text-accent-cyan font-mono font-bold block text-sm">03 // Sustainable Standards</span>
              <span className="text-foreground/75 block">Optimised material specifications designed to cut costs without reducing structural stability factors.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Leadership Profile */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto border-t border-secondary/50 space-y-12">
        <div className="space-y-2">
          <span className="eyebrow">Fig. 05 / Organization Board</span>
          <h2 className="text-3xl md:text-5xl font-light uppercase tracking-tight text-foreground">Meet Our Directors</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {leadership.map((dir, idx) => (
            <div 
              key={idx} 
              className="bg-primary/20 border border-secondary p-6 hover:border-accent-cyan transition-all duration-500 flex flex-col md:flex-row gap-6 justify-between group"
            >
              {/* Photo placeholder with fine grids */}
              <div className="w-24 h-28 bg-[#0C121E] border border-secondary flex flex-col items-center justify-center text-center p-3 text-[8px] text-white/40 font-mono relative shrink-0">
                <div className="absolute inset-0 blueprint-grid-fine opacity-20" />
                <Sparkles className="w-4 h-4 text-accent-cyan opacity-40 mb-1 group-hover:scale-110 transition-transform" />
                <span>BOARD MEMBER</span>
                <span className="text-white/20 mt-1">{idx + 1} // DS</span>
              </div>

              <div className="space-y-2 flex-grow">
                <h3 className="text-lg font-bold text-foreground group-hover:text-accent-cyan transition-colors uppercase tracking-tight">
                  {dir.name}
                </h3>
                <span className="text-[9px] text-accent-cyan font-mono uppercase tracking-widest block font-bold">
                  {dir.role}
                </span>
                <span className="text-[8px] text-steel font-mono block">
                  {dir.credentials}
                </span>
                <p className="text-xs text-foreground/70 font-light leading-relaxed pt-2">
                  {dir.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Offices / Location Info */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto border-t border-secondary/50 space-y-12">
        <div className="space-y-2">
          <span className="eyebrow">Fig. 06 / Regional Coordinates</span>
          <h2 className="text-3xl md:text-5xl font-light uppercase tracking-tight text-foreground">Where to Find Us</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          <div className="border-l-2 border-accent-cyan pl-6 py-2 space-y-2">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wide">West Bengal Office</h4>
            <p className="text-xs text-foreground/60 leading-relaxed font-light">
              Deshapran Sarani, Contai Bazar Main Rd, Bramhatala, Contai, East Midnapore, West Bengal, 721401
            </p>
          </div>
          <div className="border-l-2 border-accent-cyan pl-6 py-2 space-y-2">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wide">Odisha Office</h4>
            <p className="text-xs text-foreground/60 leading-relaxed font-light">
              Near RDM Public School, Kalaharanga Road, Patia, Bhubaneswar, Odisha, 751024
            </p>
          </div>
          <div className="h-48 rounded-none border border-secondary overflow-hidden relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3705.0795224131593!2d87.74278811494545!3d21.777183085597805!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0327ceb6ac22dd%3A0xe664a6aea836b00b!2sDeyan%20Infratech!5e0!3m2!1sen!2sin!4v1667462398776!5m2!1sen!2sin"
              className="w-full h-full border-0 filter grayscale invert contrast-125 opacity-70"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Deyan Studio Location Map"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
