import React, { useState, useEffect } from 'react';
import { Menu, X, Radio } from 'lucide-react';

interface NavLink {
  label: string;
  href: string;
}

const LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Viper Creations", href: "#viper" },
  { label: "Timeline", href: "#timeline" },
  { label: "Contact", href: "#contact" }
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  // Play a soft sound procedurally on tap
  const playClickSound = (pitch = 600) => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      if (ctx.state === 'suspended') return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.setValueAtTime(pitch, ctx.currentTime);
      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch (e) { }
  };

  // Ensure dark mode is active on mount and clean up light mode
  useEffect(() => {
    document.documentElement.classList.remove('light');
    document.documentElement.classList.add('dark');
    localStorage.removeItem('theme');
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Track active section on scroll
      const sections = LINKS.map(l => l.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    playClickSound();
    setIsOpen(false);

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-[9990] transition-all duration-300 ${scrolled
      ? 'py-3 bg-cyber-bg/85 backdrop-blur-md border-b border-cyber-purple/20 shadow-lg'
      : 'py-5 bg-transparent border-b border-transparent'
      }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Futuristic Glowing Brand Logo */}
        <div
          onClick={() => handleLinkClick('#home')}
          className="flex items-center gap-2.5 font-display text-base md:text-lg font-black tracking-widest text-gradient-purple-cyan cursor-pointer transition-all duration-300 group select-none"
        >
          <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-cyber-cyan/50 dark:border-cyber-cyan/35 shadow-[0_0_8px_rgba(0,245,212,0.35)] group-hover:shadow-[0_0_12px_rgba(0,245,212,0.65)] group-hover:scale-105 transition-all duration-500 shrink-0 relative bg-cyber-dark">
            <img
              src="/ram.jpeg"
              alt="Ram Kumar Thapa Logo"
              className="w-full h-full object-cover object-top scale-105 pointer-events-none"
            />
          </div>
          <span className="glow-text-cyan">&lt;/Ram Kumar Thapa&gt;</span>
        </div>

        {/* Desktop Nav Items */}
        <div className="hidden lg:flex items-center gap-8 select-none">
          <div className="flex items-center gap-6">
            {LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <button
                  key={link.label}
                  onClick={() => handleLinkClick(link.href)}
                  className={`font-mono text-[11px] uppercase tracking-widest transition-all duration-300 relative py-1 ${isActive
                    ? 'text-cyber-cyan font-bold glow-text-cyan'
                    : 'text-slate-400 dark:text-slate-400 hover:text-cyber-cyan dark:hover:text-white'
                    }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-cyber-cyan to-cyber-purple glow-border-cyan"></span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Secure Connection Indicator */}
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => { playClickSound(); setIsOpen(!isOpen); }}
            className="p-2 rounded-lg bg-cyber-purple/10 border border-cyber-purple/35 text-cyber-cyan hover:bg-cyber-purple/20 transition-all select-none"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-cyber-bg/95 border-b border-cyber-purple/30 backdrop-blur-lg flex flex-col p-6 gap-4 shadow-2xl z-[9990] animate-fadeIn select-none">
          {LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <button
                key={link.label}
                onClick={() => handleLinkClick(link.href)}
                className={`font-mono text-sm uppercase tracking-widest text-left py-2 border-l-2 pl-3 ${isActive
                  ? 'text-cyber-cyan font-bold border-cyber-cyan bg-cyber-cyan/5'
                  : 'text-slate-400 border-transparent hover:text-white hover:border-slate-500'
                  }`}
              >
                {link.label}
              </button>
            );
          })}

          <div className="flex items-center justify-center gap-2 border border-cyber-cyan/35 p-2.5 rounded bg-cyber-dark/80 font-mono text-[10px] text-cyber-cyan mt-2">
            <Radio className="w-4 h-4 animate-ping text-cyber-cyan" />
            <span>SECURE_CONNECTION: ON</span>
          </div>
        </div>
      )}
    </nav>
  );
};
export default Navbar;
