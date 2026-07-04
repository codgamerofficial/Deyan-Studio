export interface Project {
  id: string;
  title: string;
  subtitle: string;
  sector: 'Residential' | 'Commercial' | 'Industrial' | 'Infrastructure';
  location: string;
  year: string;
  area: string;
  description: string;
  challenges: string;
  solutions: string;
  materials: string[];
  achievements: string[];
  stats: {
    label: string;
    value: string;
  }[];
  timeline: {
    phase: string;
    date: string;
    status: 'completed' | 'current' | 'upcoming';
  }[];
  blueprints: {
    layerName: string;
    description: string;
    svgPath: string; // Used for rendering structural schematics
  }[];
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  features: string[];
  process: string[];
  faqs: { q: string; a: string }[];
}

export interface Award {
  id: string;
  title: string;
  organization: string;
  year: string;
  rank: string;
  project: string;
  description: string;
}

export const services: Service[] = [
  {
    id: 'structural',
    title: 'Structural Engineering',
    shortDesc: 'Advanced RCC, composite, and steel intensive structural design ensuring safety, efficiency, and longevity.',
    longDesc: 'We provide comprehensive structural analysis and design services using state-of-the-art tools and BIM workflows. Our designs prioritize economy and structural optimization, handling everything from high-rise concrete structures to intricate long-span steel trusses.',
    features: [
      'High-Rise Building Design (up to G+21 and beyond)',
      'Steel Intensive Truss & Arch Structural Engineering',
      'Structural Stability Analysis & Retrofitting Solutions',
      'Foundation Design for Heavy Industrial Storage Tanks',
      'RCC Bridge Widening and Infrastructure Calculations'
    ],
    process: [
      'Site Condition & Soil Report Analysis',
      'Conceptual Framing & Structural Modeling',
      'Load Computations & High-Fidelity Simulation',
      'BIM Integration & Drafting Coordination',
      'Vetting, Certification, and Site Inspections'
    ],
    faqs: [
      {
        q: 'Which structural design software does Deyan utilize?',
        a: 'We use industry-standard suites like STAAD.Pro, ETABS, SAFE, Revit, and custom structural computation sheets developed by our internal R&D team.'
      },
      {
        q: 'Can you vet and audit existing building plans?',
        a: 'Yes, we specialize in structural vetting and stability auditing, including recommending retrofitting details for older structures.'
      }
    ]
  },
  {
    id: 'architecture',
    title: 'Architecture & Master Planning',
    shortDesc: 'Eco-sensitive master plans, modern elevations, and luxury zoning layouts.',
    longDesc: 'Our architectural designs blend form and function, delivering luxury aesthetics and optimized layouts. We create modern, energy-efficient blueprints for residential complexes, commercial towers, and industrial parks.',
    features: [
      'Residential & Commercial Zoning Layouts',
      '3D Visualizations & Walkthroughs',
      'BIM & Architectural Detailing',
      'Sustainable & Energy-Efficient Green Buildings',
      'Landscaping and Master Urban Planning'
    ],
    process: [
      'Visioning & Spatial Programming',
      'Zoning, Layout & Elevation Concepts',
      'Detailed Architectural Blueprints',
      'BIM Model Synchronization',
      'Regulatory Permissions Assistance'
    ],
    faqs: [
      {
        q: 'Do you design eco-friendly and green architectures?',
        a: 'Absolutely. We integrate daylighting analysis, rain-water harvesting, passive cooling, and low-embodied carbon materials into our conceptualization.'
      }
    ]
  },
  {
    id: 'pmc',
    title: 'Project Management & Supervision',
    shortDesc: 'End-to-end site inspection, quality control, scheduling, and billing coordination.',
    longDesc: 'We manage and supervise projects to ensure they are completed on schedule, within budget, and in accordance with exact structural drawings. Our PMC team acts as the crucial link between contractors and clients.',
    features: [
      'Strict Quality Control & Assurance Audits',
      'Timeline Scheduling & Milestone Tracking',
      'Bill Verification & Contractor Valuations',
      'Material Testing Supervision',
      'Safety Compliance Monitoring'
    ],
    process: [
      'Detailed Construction Execution Plan creation',
      'Contractor Mobilization & Schedule Setups',
      'Daily Supervision & Drawing Alignment Checks',
      'Weekly Invoicing Reviews & Progress Updates',
      'Final Inspection & Handover Documentation'
    ],
    faqs: [
      {
        q: 'What is the role of Deyan PMC on site?',
        a: 'We supervise civil work, verify steel placement before casting, manage quality testing, check billing, and resolve construction details in real-time.'
      }
    ]
  },
  {
    id: 'rd',
    title: 'Research & Innovation',
    shortDesc: 'Steel intensive structural research, sustainable building materials, and academic consultancy.',
    longDesc: 'Deyan Studio is an active R&D organization. We participate in national structural steel design challenges and work on high-efficiency steel storage systems and parametric bridge architectures.',
    features: [
      'Steel Intensive Archery Academy Designs',
      'Innovative Food Grain Godowns with optimized thermal envelopes',
      'Through-type modular steel bridge prototypes',
      'Parametric structural modeling algorithms',
      'Sustainable concrete reinforcement techniques'
    ],
    process: [
      'Literature & Experimental Research Formulation',
      'Mathematical Feasibility & Finite Element Studies',
      'Prototype Modeling & Structural Benchmarking',
      'Filing Patents or Publishing Research Outputs',
      'Translating findings into active client projects'
    ],
    faqs: [
      {
        q: 'What accolades has Deyan won in structural innovation?',
        a: 'We have secured 2nd and 3rd place rankings at national competitions held by INSDAG and IIT Bombay for innovative steel structures.'
      }
    ]
  }
];

export const projects: Project[] = [
  {
    id: 'jamshedpur-highrise',
    title: 'Jamshedpur Residential G+21 Complex',
    subtitle: 'Premium Multi-Storey Residential Infrastructure',
    sector: 'Residential',
    location: 'Jamshedpur, Jharkhand',
    year: '2025',
    area: '2,50,000 sq.ft.',
    description: 'Structural design consultancy and construction supervision for a modern G+21 residential tower complex in Jamshedpur. The building features an optimized shear wall design and ductile detailing for high seismic stability (Zone III).',
    challenges: 'High wind loads and seismic factors combined with soft soil conditions at the riverfront site required deep pile foundations and advanced dynamic analysis.',
    solutions: 'Implemented a high-performance pile foundation system extending 18 meters deep. Configured dual shear-wall-frame concrete systems in ETABS to effectively distribute lateral forces.',
    materials: ['M40 Grade Concrete', 'Fe550D TMT Steel Reinforcement', 'Post-tensioned Slabs'],
    achievements: [
      'Saved 12% in steel consumption through structural optimization.',
      'Successfully completed dynamic wind tunnel simulation checks.'
    ],
    stats: [
      { label: 'Seismic Design', value: 'Zone III Certified' },
      { label: 'Concrete Used', value: '14,500 m³' },
      { label: 'Steel Reinforcement', value: '1,850 Tons' },
      { label: 'Slab Deflection', value: '< 15mm (Ideal)' }
    ],
    timeline: [
      { phase: 'Soil Investigation & Pile Load Testing', date: 'Jan 2024', status: 'completed' },
      { phase: 'Foundation & Basement Construction', date: 'May 2024', status: 'completed' },
      { phase: 'Superstructure Framing (G to G+10)', date: 'Nov 2024', status: 'completed' },
      { phase: 'Superstructure Framing (G+11 to G+21)', date: 'Apr 2025', status: 'completed' },
      { phase: 'MEP, Interiors & Finishing Works', date: 'Active', status: 'current' },
      { phase: 'Handover & Certification', date: 'Oct 2026', status: 'upcoming' }
    ],
    blueprints: [
      {
        layerName: 'Foundation Layout',
        description: 'Pile foundation layout detailing pile groups, cap designs, and heavy anchor reinforcement grids.',
        svgPath: 'M 10 10 L 90 10 L 90 90 L 10 90 Z M 30 30 L 70 30 L 70 70 L 30 70 Z M 10 50 L 90 50 M 50 10 L 50 90'
      },
      {
        layerName: 'Column Shear Walls',
        description: 'Core shear walls detailing placement surrounding elevator shafts and principal seismic boundary lines.',
        svgPath: 'M 40 20 H 60 V 80 H 40 Z M 15 35 H 25 V 65 H 15 Z M 75 35 H 85 V 65 H 75 Z'
      },
      {
        layerName: 'Framing Plan',
        description: 'Post-tensioned floor slab grid detailing primary and secondary beam alignments and spans.',
        svgPath: 'M 10 20 H 90 M 10 40 H 90 M 10 60 H 90 M 10 80 H 90 M 20 10 V 90 M 40 10 V 90 M 60 10 V 90 M 80 10 V 90'
      }
    ]
  },
  {
    id: 'insdag-archery',
    title: 'INSDAG Steel Intensive Archery Academy',
    subtitle: 'National Award-Winning Innovative Steel Architecture',
    sector: 'Infrastructure',
    location: 'National Competition (Ranked 3rd in India)',
    year: '2023',
    area: '1,20,000 sq.ft.',
    description: 'Award-winning design for a steel-intensive archery academy incorporating standard hostels. Features floating truss architectures, cantilevers, and double-curved metal sheeting designed to enable column-free indoor shooting spans.',
    challenges: 'Creating an open, column-free arena spanning 65 meters with sustainable, light-weight steel structures and incorporating hostel zones without visual obstructions.',
    solutions: 'Designed an advanced space-truss tubular steel roof system supported by hollow core steel columns. The integrated hostel utilized high-strength modular composite decks.',
    materials: ['Hollow Structural Sections (HSS)', 'Y-shaped Steel Pillars', 'Composite Decking Sheets'],
    achievements: [
      'Ranked 3rd in India by the Institute for Steel Development & Growth (INSDAG).',
      '100% column-free shooting arena with high-durability roofing.'
    ],
    stats: [
      { label: 'Clear Span', value: '65 Meters' },
      { label: 'Steel Grade', value: 'YST 310 Steel' },
      { label: 'Dead Weight Red.', value: '25% vs Concrete' },
      { label: 'Thermal Comfort', value: 'Double-Skin Roofing' }
    ],
    timeline: [
      { phase: 'Conceptualization & Parametric Study', date: 'Oct 2022', status: 'completed' },
      { phase: 'Space Truss Modeling & Analysis', date: 'Jan 2023', status: 'completed' },
      { phase: 'Connection Detail Drafting', date: 'Mar 2023', status: 'completed' },
      { phase: 'INSDAG National Defense & Presentation', date: 'Jun 2023', status: 'completed' }
    ],
    blueprints: [
      {
        layerName: 'Space Truss Grid',
        description: 'Triangulated HSS tube truss profile providing support to the double-skin curved metal roof.',
        svgPath: 'M 10 50 L 25 30 L 40 50 L 55 30 L 70 50 L 85 30 L 90 50 M 10 50 H 90 M 25 30 H 85 L 90 50 M 25 30 L 25 50 M 55 30 L 55 50 M 85 30 L 85 50'
      },
      {
        layerName: 'Y-Pillar Support',
        description: 'Hollow steel columns with branching Y-shapes designed to anchor the space frame and transfer loads.',
        svgPath: 'M 30 90 V 60 L 10 30 M 30 60 L 50 30 M 70 90 V 60 L 90 30 M 70 60 L 50 30'
      }
    ]
  },
  {
    id: 'iocl-oil-tank',
    title: 'IOCL Industrial Oil Storage Foundations',
    subtitle: 'High-Load Heavy Foundation Engineering',
    sector: 'Industrial',
    location: 'Paradip, Odisha',
    year: '2024',
    area: '4 Storage Tanks',
    description: 'Specialized structural design and soil stability vetting for heavy industrial oil storage tanks of Indian Oil Corporation Limited (IOCL) at Paradip. Designs incorporate circular pile-cap raft matrices to resist high shear stresses.',
    challenges: 'Extremely poor bearing capacity of coastal marine clay combined with heavy, shifting dynamic fluid loads of raw petroleum.',
    solutions: 'Utilized deep sand-gravel compaction piles topped with a thick, circular reinforced concrete raft slab designed to counter differential settlement.',
    materials: ['High Sulphate Resistant Cement', 'Epoxy Coated Reinforcement Bars', 'Granular Piles'],
    achievements: [
      'Zero settlement recorded over 12 months of test loading.',
      'Vetted and approved by premium governmental advisory bodies.'
    ],
    stats: [
      { label: 'Storage Capacity', value: '50,000 KL each' },
      { label: 'Foundation Diameter', value: '45 Meters' },
      { label: 'Raft Thickness', value: '1.2 Meters' },
      { label: 'Settlement Toler.', value: '< 20mm' }
    ],
    timeline: [
      { phase: 'Soil Vetting & Soil Dynamics Study', date: 'Jul 2023', status: 'completed' },
      { phase: 'Compaction Pile Setup', date: 'Oct 2023', status: 'completed' },
      { phase: 'Rebar Cage Assembly & Concrete Casting', date: 'Feb 2024', status: 'completed' },
      { phase: 'Hydrotesting & Settlement Analysis', date: 'Aug 2024', status: 'completed' }
    ],
    blueprints: [
      {
        layerName: 'Circular Raft Slab',
        description: 'Radial rebar distribution system with high density edge anchoring details.',
        svgPath: 'M 50 50 m -40 0 a 40 40 0 1 0 80 0 a 40 40 0 1 0 -80 0 M 50 10 V 90 M 10 50 H 90 M 22 22 L 78 78 M 22 78 L 78 22'
      },
      {
        layerName: 'Compaction Pile Array',
        description: 'Triangular grid showing coordinates of deep granular compaction columns.',
        svgPath: 'M 35 35 M 50 35 M 65 35 M 27 50 M 42 50 M 58 50 M 73 50 M 35 65 M 50 65 M 65 65'
      }
    ]
  },
  {
    id: 'nh57-bridge',
    title: 'NH-57 RCC Bridge Widening',
    subtitle: 'State Infrastructure Engineering',
    sector: 'Infrastructure',
    location: 'Nayagarh to Khurda, Odisha',
    year: '2024',
    area: '2-Lane Expansion',
    description: 'Structural vetting, integrity analysis, and pier reinforcement designs for widening the 2-lane National Highway bridge on NH-57, ensuring structural safety under increased vehicular load classes.',
    challenges: 'Extending the existing concrete piers without compromising the structural integrity of the active, high-traffic bridge.',
    solutions: 'Designed high-strength structural collars and transverse post-tensioning anchors to bind new expansion girders to the old concrete piers securely.',
    materials: ['Self-Compacting Concrete', 'Prestressed Tendons', 'Carbon Fiber Wraps'],
    achievements: [
      'Completed peer extensions without any traffic shutdowns.',
      'Integrity tests showed complete load-sharing alignment between sections.'
    ],
    stats: [
      { label: 'Span Length', value: '240 Meters' },
      { label: 'Load Rating', value: 'IRC Class 70R' },
      { label: 'Pier Extension', value: '3.5 Meters' },
      { label: 'Anchor Tensile', value: '1860 MPa' }
    ],
    timeline: [
      { phase: 'Bridge Integrity Diagnostics', date: 'Sep 2023', status: 'completed' },
      { phase: 'Transverse Collar Design Vetting', date: 'Dec 2023', status: 'completed' },
      { phase: 'Pier Collar Casting', date: 'Apr 2024', status: 'completed' },
      { phase: 'Load Testing with Heavy Vehicle Rows', date: 'Nov 2024', status: 'completed' }
    ],
    blueprints: [
      {
        layerName: 'Pier Extension Collar',
        description: 'Reinforced concrete collar anchoring detail surrounding existing pier structures.',
        svgPath: 'M 30 30 H 70 V 70 H 30 Z M 40 40 H 60 V 60 H 40 Z M 20 50 H 30 M 70 50 H 80 M 50 20 V 30 M 50 70 V 80'
      }
    ]
  }
];

export const awards: Award[] = [
  {
    id: 'insdag-3rd',
    title: 'Steel Intensive Archery Academy with Hostel',
    organization: 'Institute for Steel Development & Growth (INSDAG)',
    year: '2022-2023',
    rank: '3rd Place in India',
    project: 'INSDAG Steel Intensive Archery Academy',
    description: 'Recognized for designing a sustainable steel structure utilizing clear open spans, advanced space trusses, and modular composite decks.'
  },
  {
    id: 'insdag-2nd',
    title: 'Steel Intensive Innovative Food Grain Godown',
    organization: 'Institute for Steel Development & Growth (INSDAG)',
    year: '2019',
    rank: '2nd Place in India',
    project: 'Innovative Food Grain Godowns',
    description: 'Awarded for an innovative, cost-effective structural steel design that minimizes thermal transmission and extends food grain storage shelf-life.'
  },
  {
    id: 'iitb-bridge',
    title: 'Modular Through-Type Truss Bridge',
    organization: 'IIT Bombay Techfest (Bridge Builder)',
    year: '2020',
    rank: '2nd Position',
    project: 'Modular Truss Bridge Concept',
    description: 'Recognized for building and simulating a steel bridge truss structure that optimizes weight-to-load distribution profiles.'
  },
  {
    id: 'iitb-encode',
    title: 'Composite G+10 Residential Building Design',
    organization: 'IIT Bombay Techfest (Encode Steel)',
    year: '2018',
    rank: '2nd Best Design in India',
    project: 'Composite Residential Tower Design',
    description: 'Awarded for structural framing drawings of a composite steel-concrete G+10 apartment optimized for maximum seismic dissipation.'
  }
];

// Initial mock state for client workspace, employee dashboard, and admin CRM
export interface Invoice {
  id: string;
  project: string;
  amount: string;
  date: string;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
}

export interface Task {
  id: string;
  title: string;
  project: string;
  assignee: string;
  status: 'todo' | 'inprogress' | 'completed';
  deadline: string;
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  projectType: string;
  message: string;
  status: 'new' | 'qualified' | 'archived';
  date: string;
}

export const initialInvoices: Invoice[] = [
  { id: 'INV-2026-001', project: 'Jamshedpur G+21 Complex', amount: '₹12,50,000', date: '2026-06-15', dueDate: '2026-07-15', status: 'pending' },
  { id: 'INV-2026-002', project: 'IOCL Paradip Tank Vetting', amount: '₹4,80,000', date: '2026-05-10', dueDate: '2026-06-10', status: 'paid' },
  { id: 'INV-2026-003', project: 'NH-57 Pier Collar Audit', amount: '₹8,20,000', date: '2026-06-01', dueDate: '2026-07-01', status: 'overdue' }
];

export const initialTasks: Task[] = [
  { id: 'TSK-101', title: 'Compile Jamshedpur Pile Load Reports', project: 'Jamshedpur Residential Complex', assignee: 'Debdatta Chakraborty', status: 'inprogress', deadline: '2026-07-08' },
  { id: 'TSK-102', title: 'Draft AutoCAD drawing for Mayapur Dome stability', project: 'Mayapur Temple Dome', assignee: 'Debarshi Sahoo', status: 'todo', deadline: '2026-07-12' },
  { id: 'TSK-103', title: 'Complete FEA calculations for IOCL foundation Cap', project: 'IOCL Paradip Storage', assignee: 'Debdatta Chakraborty', status: 'completed', deadline: '2026-07-01' }
];

export const initialLeads: Lead[] = [
  { id: 'LD-901', name: 'Alok Mishra', company: 'Odisha Developers Corp', email: 'alok@odishadevs.com', projectType: 'Commercial Complex (G+12)', message: 'Requesting quotation for architectural layout and structural vetting for our upcoming commercial tower in Bhubaneswar.', status: 'new', date: '2026-07-01' },
  { id: 'LD-902', name: 'Sanjay Sen', company: 'Bengal Warehouses Ltd', email: 'sanjay@bengalwh.in', projectType: 'Industrial Cold Storage', message: 'Looking for a light-gauge steel intensive design for a warehouse complex in Haldia. Please send brochure.', status: 'qualified', date: '2026-06-28' }
];
