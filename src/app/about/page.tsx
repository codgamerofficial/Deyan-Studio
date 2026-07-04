import Link from 'next/link';
import { Target, Users, Landmark, FileText, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  const leadership = [
    {
      name: 'Debarshi Sahoo',
      role: 'Director & Structural Consultant',
      bio: 'Leads the company with a strong background in building consultancy and structural design, holding a Master\'s in Structural Engineering from KIIT. Over 7 years in the field including 3+ years teaching on industrial training programs; served as Assistant Teacher at KIIT University (2019–2021), and worked on the NHAI bridge construction project and the NPCIL nuclear power plant project under Gammon India Ltd.'
    },
    {
      name: 'Debdatta Chakraborty',
      role: 'Director & Design Consultant',
      bio: 'Civil engineering background with a Bachelor\'s from KIIT. Affiliated Member of the American Society of Civil Engineers, with 3+ years in planning, design and drafting. Autodesk-certified, award-winning drafting engineer with expertise in Vaastu consultation and Green Building Design practice; has also taught design and drafting programs for 2+ years.'
    },
    {
      name: 'Soham De',
      role: 'Civil Consultant',
      bio: 'Bachelor\'s in Civil Engineering from KIIT University, Bhubaneswar. Former Secretary, ASCE KIIT Student Chapter, with 3+ years in structural analysis, design and detailing across Structural Stability Analysis projects in Kolkata, Bhubaneswar & Kanthi. Has tutored design and drafting programs for 2+ years.'
    },
    {
      name: 'Sayan Dey',
      role: 'PMC Consultant',
      bio: '5+ years across Ashiana, Livspace and Cushman & Wakefield. A co-founder with the organisation since inception; Bachelor\'s in Civil from KIIT and MBA in Construction Management from JNU. Leads the PMC section, dealing directly with Deyan\'s client base.'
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
    <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-24">
      {/* Background blueprint grid overlay */}
      <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />

      {/* Header section / Page Hero */}
      <div className="space-y-6 pt-8 relative z-10">
        <span className="text-[10px] tracking-[0.3em] text-accent-cyan uppercase font-semibold">Home / About</span>
        <h1 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-foreground">Five founders, one long span.</h1>
        <p className="max-w-3xl text-sm md:text-base text-steel font-light leading-relaxed">
          Our journey started in 2019 with five young, versatile entrepreneurs — since then we've grown into a full building-consultancy practice backed by working professionals, industrial experts and veteran academicians.
        </p>
      </div>

      {/* Corporate Philosophy / Brief History Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
        <div className="space-y-4">
          <span className="eyebrow">Sheet 01 — Brief History</span>
          <h2 className="text-2xl font-bold tracking-tight text-foreground uppercase">Built on economic, aggressive design.</h2>
          <p className="text-xs text-steel leading-relaxed font-light">
            The organisation is backed by working professionals, multiple industrial experts and a mixed client base spread across India. We're actively involved in Design, Engineering, Supervision &amp; PMC Services.
          </p>
          <p className="text-xs text-steel leading-relaxed font-light">
            With parallel expertise in both RCC &amp; Steel Design, we've completed multiple National Award-winning projects for prestigious organisations like INSDAG, IIT Bombay &amp; IIT Kharagpur. We're motivated by one vision: becoming India's leading structural consultancy firm, with an efficient, sustainable design practice and a rapid-growth mindset.
          </p>
        </div>

        <div className="glass-premium p-8 rounded-lg border border-secondary space-y-4">
          <span className="eyebrow">What Makes Us Standout</span>
          <ul className="space-y-4 text-xs font-light text-foreground/80">
            <li>
              <span className="text-accent-cyan font-mono font-bold block text-sm">01. Full-fledged consultancy</span>
              <span className="text-foreground/70 block">Building consultancy services from scratch to finish, under one roof.</span>
            </li>
            <li>
              <span className="text-accent-cyan font-mono font-bold block text-sm">02. Balanced team</span>
              <span className="text-foreground/70 block">Experienced professionals working alongside talented young individuals.</span>
            </li>
            <li>
              <span className="text-accent-cyan font-mono font-bold block text-sm">03. Optimised &amp; economic</span>
              <span className="text-foreground/70 block">Design solutions engineered for on-time delivery without inflating cost.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Leadership Profile */}
      <section className="space-y-12 relative z-10 border-t border-secondary pt-16">
        <div className="space-y-2">
          <span className="eyebrow">Sheet 02 — Leadership</span>
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-foreground">Meet Our Leadership</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {leadership.map((dir, idx) => (
            <div key={idx} className="glass p-6 rounded-lg border border-secondary space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                {/* Photo placeholder */}
                <div className="w-24 h-28 bg-foreground/5 border border-secondary flex items-center justify-center text-center p-3 text-[10px] text-foreground/50 font-mono">
                  Photo:<br />{dir.name}
                </div>
                <h3 className="text-lg font-bold text-foreground pt-2">{dir.name}</h3>
                <span className="text-xs text-accent-cyan uppercase tracking-widest font-semibold block">{dir.role}</span>
                <p className="text-xs text-foreground/75 font-light leading-relaxed pt-2">{dir.bio}</p>
              </div>
              <div className="pt-4 text-[10px] font-mono text-foreground/35">
                DEYAN STUDIO // BOARD MEMBER
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Offices / Map */}
      <section className="space-y-12 relative z-10 border-t border-secondary pt-16">
        <div className="space-y-2">
          <span className="eyebrow">Sheet 03 — Our Offices</span>
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-foreground">Where to find us</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border-l-2 border-accent-blue pl-6 py-2 space-y-2">
            <h4 className="text-sm font-bold text-foreground uppercase">West Bengal</h4>
            <p className="text-xs text-steel leading-relaxed font-light">
              Deshapran Sarani, Contai Bazar Main Rd, Bramhatala, Contai, East Midnapore, West Bengal, 721401
            </p>
          </div>
          <div className="border-l-2 border-accent-blue pl-6 py-2 space-y-2">
            <h4 className="text-sm font-bold text-foreground uppercase">Odisha</h4>
            <p className="text-xs text-steel leading-relaxed font-light">
              Near RDM Public School, Kalaharanga Road, Patia, Bhubaneswar, Odisha, 751024
            </p>
          </div>
          <div className="h-48 rounded border border-secondary overflow-hidden relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3705.0795224131593!2d87.74278811494545!3d21.777183085597805!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0327ceb6ac22dd%3A0xe664a6aea836b00b!2sDeyan%20Infratech!5e0!3m2!1sen!2sin!4v1667462398776!5m2!1sen!2sin"
              className="w-full h-full border-0 filter grayscale invert contrast-125"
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
