'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface StatItemProps {
  value: number;
  suffix?: string;
  label: string;
}

function StatItem({ value, suffix = '', label }: StatItemProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000; // 2 seconds count up
    const increment = value / (duration / 16); // ~60fps
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 border-r border-white/5 last:border-r-0">
      <div className="text-3xl md:text-5xl font-extrabold text-white font-mono tracking-tight flex items-baseline">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-accent-cyan">
          {count}
        </span>
        <span className="text-accent-cyan ml-0.5">{suffix}</span>
      </div>
      <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/50 mt-2 text-center font-light">
        {label}
      </span>
    </div>
  );
}

export default function StatsCounter() {
  const stats = [
    { value: 4, label: 'National Award Projects', suffix: '' },
    { value: 120, label: 'Completed Projects', suffix: '+' },
    { value: 15, label: 'Cities Served', suffix: '+' },
    { value: 12, label: 'Combined Experience', suffix: ' Yrs' }
  ];

  return (
    <div className="glass-premium rounded-xl grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/5 p-2 shadow-2xl relative z-10">
      {stats.map((stat, idx) => (
        <StatItem
          key={idx}
          value={stat.value}
          suffix={stat.suffix}
          label={stat.label}
        />
      ))}
    </div>
  );
}
