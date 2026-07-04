'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ShieldAlert, Cpu, UserCheck, Sun, Moon } from 'lucide-react';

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
      // Default to dark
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
    <nav className="fixed top-0 left-0 w-full z-45 bg-background/90 border-b border-secondary py-4 px-6 md:px-12 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo - Rotated DI Square */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="w-[34px] h-[34px] border-[1.5px] border-accent-cyan grid place-items-center font-mono text-accent-cyan text-xs transform rotate-45 transition-transform duration-500 group-hover:rotate-[225deg]">
            <span className="transform -rotate-45 font-bold">DI</span>
          </div>
          <div className="flex flex-col justify-start">
            <span className="text-lg font-bold tracking-wider text-foreground transition-colors group-hover:text-accent-cyan">
              Deyan
            </span>
            <span className="text-[9px] tracking-[0.12em] text-foreground/60 -mt-1 uppercase transition-colors">
              Studio
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-wide transition-all duration-300 hover:text-foreground relative py-1 ${
                pathname === link.href ? 'text-foreground font-medium after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:height-[2px] after:bg-accent-cyan' : 'text-foreground/75'
              }`}
            >
              {link.name}
            </Link>
          ))}

          {/* Dashboards Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowDashboards(!showDashboards)}
              onMouseEnter={() => setShowDashboards(true)}
              className={`text-sm tracking-wide transition-all duration-300 hover:text-foreground flex items-center gap-1 ${
                pathname.startsWith('/dashboard') ? 'text-foreground font-medium' : 'text-foreground/75'
              }`}
            >
              Portals
              <span className={`text-[10px] transition-transform duration-300 ${showDashboards ? 'rotate-180' : ''}`}>▼</span>
            </button>

            {showDashboards && (
              <div
                className="absolute top-8 right-0 w-56 bg-primary border border-secondary rounded p-2 flex flex-col space-y-1 shadow-2xl"
                onMouseLeave={() => setShowDashboards(false)}
              >
                {dashboardOptions.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 text-xs tracking-wider uppercase p-2.5 rounded hover:bg-foreground/5 transition-all duration-300 ${
                        pathname === item.href ? 'text-accent-cyan bg-foreground/5 font-semibold' : 'text-foreground/85'
                      }`}
                      onClick={() => setShowDashboards(false)}
                    >
                      <Icon className="w-4 h-4 text-accent-cyan" />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 text-foreground/75 hover:text-foreground hover:bg-foreground/5 rounded transition-all shrink-0"
            aria-label="Toggle dark mode"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-accent-cyan" />}
          </button>
        </div>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/contact"
            className="text-xs uppercase tracking-wider border border-accent-cyan bg-accent-cyan/5 hover:bg-accent-cyan hover:text-primary px-5 py-2.5 rounded transition-all duration-300 font-mono"
          >
            Enquire Now
          </Link>
        </div>

        {/* Mobile menu button & Mobile theme switch */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 text-foreground/75 hover:text-foreground rounded"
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
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-primary border-b border-secondary p-6 flex flex-col space-y-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-widest uppercase hover:text-accent-cyan ${
                pathname === link.href ? 'text-accent-cyan font-semibold' : 'text-foreground/85'
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          <div className="border-t border-secondary pt-4 flex flex-col space-y-3">
            <span className="text-[10px] tracking-[0.2em] uppercase text-foreground/45">Workspaces</span>
            {dashboardOptions.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs uppercase tracking-wider text-foreground/80 hover:text-accent-cyan flex items-center gap-2"
                onClick={() => setIsOpen(false)}
              >
                <item.icon className="w-3.5 h-3.5 text-accent-cyan" />
                {item.name}
              </Link>
            ))}
          </div>

          <Link
            href="/contact"
            className="text-center text-xs uppercase tracking-widest border border-accent-cyan bg-accent-cyan/10 py-3 rounded hover:bg-accent-cyan transition-all duration-300"
            onClick={() => setIsOpen(false)}
          >
            Enquire Now
          </Link>
        </div>
      )}
    </nav>
  );
}
