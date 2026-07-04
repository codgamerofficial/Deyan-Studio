'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface MapPoint {
  id: string;
  name: string;
  location: string;
  coords: { x: number; y: number }; // Percentage values for SVG positioning
  projectType: string;
  description: string;
  projectId: string;
}

export default function InteractiveMap() {
  const [activePoint, setActivePoint] = useState<MapPoint | null>(null);

  const points: MapPoint[] = [
    {
      id: 'jamshedpur',
      name: 'Residential G+21 Complex',
      location: 'Jamshedpur, Jharkhand',
      coords: { x: 62, y: 52 },
      projectType: 'High-Rise RCC Structure',
      description: 'Structural designs and earthquake-resistant detailing (Zone III) for a premium 21-storey tower complex.',
      projectId: 'jamshedpur-highrise'
    },
    {
      id: 'paradip',
      name: 'IOCL Industrial Oil Tanks',
      location: 'Paradip, Odisha',
      coords: { x: 65, y: 58 },
      projectType: 'Heavy Pile Foundation',
      description: 'Dynamic soil vetting and heavy-load foundations over coastal marine clay beds.',
      projectId: 'iocl-oil-tank'
    },
    {
      id: 'nayagarh',
      name: 'NH-57 Bridge Expansion',
      location: 'Nayagarh, Odisha',
      coords: { x: 60, y: 61 },
      projectType: 'RCC Bridge Widening',
      description: 'Transverse post-tensioned pier collar retrofitting to support double-lane highway capacity expansions.',
      projectId: 'nh57-bridge'
    },
    {
      id: 'assam',
      name: 'JJM Water Reservoirs',
      location: 'Assam (70+ Sites)',
      coords: { x: 86, y: 39 },
      projectType: 'Steel & RCC Water Tanks',
      description: 'Design and standard estimation under the central government PM Jal Jeevan Mission.',
      projectId: 'insdag-archery' // Link to a general showcase
    }
  ];

  return (
    <div className="glass-premium rounded-2xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-5 gap-8 items-center relative overflow-hidden">
      {/* Background blueprint overlay */}
      <div className="absolute inset-0 blueprint-grid opacity-15 pointer-events-none" />

      {/* Description Panel */}
      <div className="lg:col-span-2 space-y-6 relative z-10">
        <div className="space-y-2">
          <span className="text-[10px] tracking-[0.25em] text-accent-cyan uppercase font-semibold">National Footprint</span>
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white">Engineering Across India</h3>
        </div>
        <p className="text-white/60 text-sm font-light leading-relaxed">
          From seismic-resistant structures in Jamshedpur to industrial foundations in coastal Odisha and water schemes in Assam, our structural consultants deliver stability where it matters.
        </p>
        
        <div className="border-t border-white/10 pt-6">
          <AnimatePresence mode="wait">
            {activePoint ? (
              <motion.div
                key={activePoint.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-3"
              >
                <div className="inline-flex px-2 py-0.5 rounded text-[10px] tracking-wider uppercase bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20">
                  {activePoint.projectType}
                </div>
                <h4 className="text-lg font-semibold text-white">{activePoint.name}</h4>
                <p className="text-xs text-white/50">{activePoint.location}</p>
                <p className="text-xs text-white/70 leading-relaxed font-light">{activePoint.description}</p>
                <Link
                  href={`/projects/${activePoint.projectId}`}
                  className="inline-flex items-center gap-1.5 text-xs text-accent-cyan hover:underline group pt-2"
                >
                  Explore Detailed Case Study
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-white/40 text-xs italic py-8"
              >
                Hover or click on the map nodes to explore active regional projects.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* SVG India Map Container */}
      <div className="lg:col-span-3 flex justify-center items-center relative min-h-[380px] w-full">
        {/* Simplified abstract SVG shape of India map to serve as a premium representation */}
        <svg
          viewBox="0 0 400 450"
          className="w-full max-w-[340px] md:max-w-[380px] h-auto text-white/10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Abstract path representation of India border */}
          <path d="M 120 70 L 150 45 L 180 50 L 190 30 L 210 50 L 225 35 L 230 65 L 210 90 L 212 120 L 235 125 L 255 110 L 270 120 L 285 105 L 305 115 L 340 100 L 350 115 L 345 130 L 365 140 L 375 160 L 360 180 L 330 178 L 320 190 L 315 210 L 280 205 L 265 215 L 250 200 L 248 180 L 238 180 L 235 200 L 225 215 L 228 245 L 210 260 L 198 280 L 202 310 L 190 340 L 175 375 L 170 395 L 165 410 L 155 390 L 148 350 L 138 330 L 125 310 L 120 280 L 105 260 L 110 240 L 95 215 L 90 190 L 75 178 L 50 180 L 40 150 L 60 135 L 85 135 L 100 115 L 108 95 Z" className="fill-white/[0.02]" />
          
          {/* Neighbour lines */}
          <path d="M 235 125 L 240 145 L 270 155 L 280 170" strokeDasharray="3 3" className="stroke-white/5" />
          
          {/* Project Coordinate Pins */}
          {points.map((point) => {
            const isActive = activePoint?.id === point.id;
            return (
              <g
                key={point.id}
                className="cursor-pointer group"
                onClick={() => setActivePoint(point)}
                onMouseEnter={() => setActivePoint(point)}
              >
                {/* Outer pulsing ring */}
                <circle
                  cx={point.coords.x * 4}
                  cy={point.coords.y * 4.5}
                  r={isActive ? 12 : 6}
                  className={`transition-all duration-300 fill-accent-cyan/10 stroke-accent-cyan ${
                    isActive ? 'stroke-2 opacity-100' : 'stroke-1 opacity-60 group-hover:opacity-100'
                  }`}
                />
                
                {/* Core point dot */}
                <circle
                  cx={point.coords.x * 4}
                  cy={point.coords.y * 4.5}
                  r="3.5"
                  className={`transition-all duration-300 ${
                    isActive ? 'fill-accent-cyan shadow-lg shadow-accent-cyan' : 'fill-accent-blue group-hover:fill-accent-cyan'
                  }`}
                />

                {/* Styled Pin Icon */}
                <g transform={`translate(${point.coords.x * 4 - 8}, ${point.coords.y * 4.5 - 20})`}>
                  <motion.path
                    d="M8 2.5C4.96 2.5 2.5 4.96 2.5 8C2.5 12.12 8 17.5 8 17.5C8 17.5 13.5 12.12 13.5 8C13.5 4.96 11.04 2.5 8 2.5ZM8 10.5C6.62 10.5 5.5 9.38 5.5 8C5.5 6.62 6.62 5.5 8 5.5C9.38 5.5 10.5 6.62 10.5 8C10.5 9.38 9.38 10.5 8 10.5Z"
                    className={`transition-colors duration-300 ${isActive ? 'fill-accent-cyan' : 'fill-transparent'}`}
                    animate={{ y: isActive ? -3 : 0 }}
                  />
                </g>
              </g>
            );
          })}
        </svg>

        {/* Ambient Grid overlay labels */}
        <div className="absolute top-2 left-2 text-[9px] font-mono text-white/20 select-none">
          GRID REF: 22.9868° N, 87.8550° E
        </div>
      </div>
    </div>
  );
}
