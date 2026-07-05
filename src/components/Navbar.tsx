'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ShieldAlert, Cpu, UserCheck, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showDashboards, setShowDashboards] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const pathname = usePathname();

  useEffect(() => {
    const saved = localStorage.getItem('deyan_theme') as 'light' | 'dark';
    if (saved) {
      setTheme(saved);
      if (saved === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } else {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('deyan_theme', next);
    if (next === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const links = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Projects', href: '/projects' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Innovation Lab', href: '/innovation' },
  ];

  const dashboardOptions = [
    { name: 'Client Dashboard', href: '/dashboard/client', icon: UserCheck },
    { name: 'Employee Portal', href: '/dashboard/employee', icon: Cpu },
    { name: 'Admin Control', href: '/dashboard/admin', icon: ShieldAlert },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-45 bg-background/80 border-b border-secondary/50 py-4 px-6 md:px-12 backdrop-blur-xl transition-colors duration-400">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo - Rotated DI Square replaced with Actual Logo */}
        <Link href="/" className="group flex items-center bg-white px-3.5 py-1.5 rounded-none border border-secondary shadow-sm hover:border-accent-cyan transition-all duration-300">
          <img 
            src="/logo.png" 
            alt="Deyan Studio Logo" 
            className="h-8 w-auto object-contain -my-1.5 select-none"
          />
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs uppercase tracking-widest transition-all duration-300 hover:text-foreground relative py-1 font-mono ${
                pathname === link.href ? 'text-foreground font-bold' : 'text-foreground/60'
              }`}
            >
              {link.name}
              {pathname === link.href && (
                <motion.span 
                  layoutId="activeNavTab"
                  className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-accent-cyan"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}

          {/* Dashboards Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowDashboards(!showDashboards)}
              onMouseEnter={() => setShowDashboards(true)}
              className={`text-xs uppercase tracking-widest transition-all duration-300 hover:text-foreground flex items-center gap-1 font-mono ${
                pathname.startsWith('/dashboard') ? 'text-foreground font-bold' : 'text-foreground/60'
              }`}
            >
              Portals
              <span className={`text-[8px] transition-transform duration-300 ${showDashboards ? 'rotate-180' : ''}`}>▼</span>
            </button>

            <AnimatePresence>
              {showDashboards && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute top-8 right-0 w-56 bg-primary border border-secondary rounded-none p-2 flex flex-col space-y-1 shadow-2xl z-50"
                  onMouseLeave={() => setShowDashboards(false)}
                >
                  {dashboardOptions.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-3 text-[10px] tracking-wider uppercase p-2.5 hover:bg-foreground/5 transition-all duration-300 font-mono ${
                          pathname === item.href ? 'text-accent-cyan bg-foreground/5 font-semibold' : 'text-foreground/80'
                        }`}
                        onClick={() => setShowDashboards(false)}
                      >
                        <Icon className="w-3.5 h-3.5 text-accent-cyan" />
                        {item.name}
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 text-foreground/60 hover:text-foreground hover:bg-foreground/5 rounded-none transition-all shrink-0 cursor-pointer"
            aria-label="Toggle dark mode"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-accent-cyan" />}
          </button>
        </div>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/contact"
            className="text-[10px] uppercase tracking-widest border border-accent-cyan bg-accent-cyan/5 hover:bg-accent-cyan hover:text-primary px-5 py-2.5 rounded-none transition-all duration-300 font-mono"
          >
            Enquire Now
          </Link>
        </div>

        {/* Mobile menu button & Mobile theme switch */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 text-foreground/60 hover:text-foreground rounded-none"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-accent-cyan" />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-foreground hover:text-accent-cyan transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-primary border-b border-secondary p-6 flex flex-col space-y-6 overflow-hidden"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs tracking-widest uppercase hover:text-accent-cyan font-mono ${
                  pathname === link.href ? 'text-accent-cyan font-semibold' : 'text-foreground/80'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            <div className="border-t border-secondary pt-4 flex flex-col space-y-3">
              <span className="text-[9px] tracking-[0.2em] uppercase text-foreground/45 font-mono">Workspaces</span>
              {dashboardOptions.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[10px] uppercase tracking-wider text-foreground/80 hover:text-accent-cyan flex items-center gap-2 font-mono"
                  onClick={() => setIsOpen(false)}
                >
                  <item.icon className="w-3.5 h-3.5 text-accent-cyan" />
                  {item.name}
                </Link>
              ))}
            </div>

            <Link
              href="/contact"
              className="text-center text-[10px] uppercase tracking-widest border border-accent-cyan bg-accent-cyan/10 py-3 rounded-none hover:bg-accent-cyan transition-all duration-300 font-mono"
              onClick={() => setIsOpen(false)}
            >
              Enquire Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
