import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-foreground/80 border-t border-secondary relative overflow-hidden transition-colors duration-300">
      {/* Background blueprint grid overlay */}
      <div className="absolute inset-0 grid-bg-dark opacity-5 pointer-events-none" />

      {/* Top Footer Segment */}
      <div className="max-w-7xl mx-auto py-16 px-6 md:px-12 relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-secondary">
        
        {/* Brand Information */}
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-[30px] h-[30px] border border-accent-cyan grid place-items-center font-mono text-accent-cyan text-[10px] transform rotate-45">
              <span className="transform -rotate-45 font-bold">DI</span>
            </div>
            <div className="flex flex-col justify-start">
              <span className="text-base font-bold tracking-wider text-foreground">Deyan</span>
              <span className="text-[8px] tracking-[0.12em] text-foreground/60 -mt-1 uppercase">Studio</span>
            </div>
          </Link>
          <p className="text-xs text-foreground/70 max-w-xs font-light leading-relaxed">
            Deyan Studio is an elite structural design, building architecture, PMC, and engineering research consultancy.
          </p>
        </div>

        {/* Explore Links */}
        <div className="space-y-4">
          <h4 className="text-[11px] font-mono text-foreground uppercase tracking-widest font-semibold">Explore</h4>
          <div className="flex flex-col space-y-2 text-xs font-light">
            <Link href="/" className="hover:text-accent-cyan transition-colors">Home</Link>
            <Link href="/about" className="hover:text-accent-cyan transition-colors">About Us</Link>
            <Link href="/services" className="hover:text-accent-cyan transition-colors">Our Services</Link>
            <Link href="/projects" className="hover:text-accent-cyan transition-colors">Engineering Portfolio</Link>
            <Link href="/portfolio" className="hover:text-accent-cyan transition-colors">Interior Gallery</Link>
          </div>
        </div>

        {/* Corporate Details */}
        <div className="space-y-4">
          <h4 className="text-[11px] font-mono text-foreground uppercase tracking-widest font-semibold">Vitals</h4>
          <div className="flex flex-col space-y-1.5 text-xs font-mono font-light text-foreground/50">
            <span>CIN: U42101WB2022PTC258284</span>
            <span>WB Office: Contai, Midnapore</span>
            <span>OD Office: Patia, Bhubaneswar</span>
          </div>
        </div>

        {/* Contact info */}
        <div className="space-y-4">
          <h4 className="text-[11px] font-mono text-foreground uppercase tracking-widest font-semibold">Communication</h4>
          <div className="flex flex-col space-y-2 text-xs font-light">
            <span className="font-mono text-foreground/80">info@deyan.in</span>
            <Link
              href="/contact"
              className="text-accent-cyan hover:underline font-mono uppercase text-[10px] tracking-wider"
            >
              Start Collaboration →
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Footer Segment: The Drawing Stamp / Title Block */}
      <div className="max-w-7xl mx-auto py-8 px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-[10px] font-mono tracking-wider opacity-60">
          &copy; {currentYear} Deyan Studio Pvt. Ltd. All rights reserved.
        </p>

        {/* Title Block Box (styled like a real drawing sheet's stamp box) */}
        <div className="flex border border-secondary font-mono text-[10px] select-none text-foreground/75 shrink-0 bg-background/50">
          <div className="px-4 py-2 border-r border-secondary">
            <span className="block text-[8px] uppercase opacity-60">Project</span>
            <span className="font-bold text-foreground uppercase">Deyan Studio</span>
          </div>
          <div className="px-4 py-2 border-r border-secondary">
            <span className="block text-[8px] uppercase opacity-60">Sheet No</span>
            <span className="font-bold text-accent-cyan">INDEX-01</span>
          </div>
          <div className="px-4 py-2">
            <span className="block text-[8px] uppercase opacity-60">Scale</span>
            <span className="font-bold text-foreground">NTS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
