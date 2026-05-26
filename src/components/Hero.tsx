import React, { useEffect, useState } from 'react';
import { ArrowDown, Download } from 'lucide-react';
import WorkstationCanvas from './ThreeCanvas/WorkstationScene';
import MusicVisualizer from './MusicVisualizer';

const ROLES = ["Full-Stack Engineer", "AI and LLM Engineer", "Python Developer"];

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Play audio sound procedurally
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
      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (e) { }
  };

  // Typing effect hook
  useEffect(() => {
    let timer: number;
    const fullText = ROLES[roleIndex];
    const typingSpeed = isDeleting ? 40 : 100;

    if (!isDeleting && currentText === fullText) {
      // Pause before deleting
      timer = window.setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    } else {
      timer = window.setTimeout(() => {
        setCurrentText((prev) =>
          isDeleting
            ? fullText.substring(0, prev.length - 1)
            : fullText.substring(0, prev.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  const handleCTA = (targetId: string) => {
    playClickSound(800);
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center pt-24 pb-16 overflow-hidden select-none"
    >
      {/* Background neon grid lines */}
      <div className="absolute inset-0 cyber-grid opacity-35 -z-10"></div>
      <div className="absolute inset-0 cyber-grid-cyan opacity-25 -z-10"></div>

      {/* Decorative vertical coordinates HUD lines */}
      <div className="absolute left-6 top-1/4 h-1/2 w-[1px] bg-gradient-to-b from-transparent via-cyber-purple/30 to-transparent pointer-events-none hidden md:block"></div>
      <div className="absolute right-6 top-1/4 h-1/2 w-[1px] bg-gradient-to-b from-transparent via-cyber-cyan/30 to-transparent pointer-events-none hidden md:block"></div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">

        {/* Left Side: Immersive Text & CTAs */}
        <div className="lg:col-span-6 flex flex-col text-left justify-center order-2 lg:order-1">

          {/* Greeting Hero Title */}
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-2">
            Hi, I’m <span className="text-gradient-purple-cyan glow-text-cyan">Ram</span>
          </h1>

          {/* Typewriter role text */}
          <h2 className="text-lg sm:text-xl xl:text-2xl font-mono text-cyber-purple font-semibold tracking-wide mb-5 flex items-center min-h-[36px]">
            <span>I'm a&nbsp;</span>
            <span className="text-cyber-cyan glow-text-cyan border-r-[2px] border-cyber-cyan pr-1 animate-pulse">
              {currentText}
            </span>
          </h2>

          {/* Bio paragraph */}
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-sans max-w-xl leading-relaxed mb-8">
            Specializing in designing high-security, high-availability SaaS environments for international markets, specifically **US healthcare**. Integrating semantic search RAG algorithms, fine-tuned dense embeddings, and robust React/Django interfaces.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <button
              onClick={() => handleCTA('#projects')}
              className="px-6 py-3 rounded-lg bg-cyber-purple hover:bg-cyber-purple/85 text-white font-mono text-xs tracking-wider font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(157,78,221,0.5)] border border-cyber-purple/45 flex items-center gap-2"
            >
              <ArrowDown className="w-4 h-4 text-cyber-cyan" />
              <span>View Projects</span>
            </button>

            <a
              href="/ram_kumar_thapa.pdf"
              download="ram_kumar_thapa.pdf"
              onClick={() => playClickSound(500)}
              className="px-6 py-3 rounded-lg bg-white/5 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-800 dark:text-white font-mono text-xs tracking-wider font-bold transition-all duration-300 border border-slate-300 dark:border-white/15 hover:border-cyber-cyan/50 transform hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-slate-500 dark:text-slate-400" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Music Visualizer Widget embedded inside left side */}
          <div className="w-full xl:max-w-md">
            <MusicVisualizer />
          </div>

        </div>

        {/* Right Side: Interactive R3F floating Workstation */}
        <div className="lg:col-span-6 order-1 lg:order-2 flex items-center justify-center relative w-full h-[350px] sm:h-[450px] lg:h-[550px]">

          {/* Neon background light burst */}
          <div className="absolute w-[200px] h-[200px] sm:w-[350px] sm:h-[350px] rounded-full bg-gradient-to-tr from-cyber-purple to-cyber-cyan opacity-20 blur-[80px] sm:blur-[120px] -z-10 pointer-events-none"></div>

          {/* Main 3D Canvas element */}
          <div className="w-full h-full border border-white/5 bg-black/25 backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl relative">
            <WorkstationCanvas />
          </div>

        </div>

      </div>
    </section>
  );
};
export default Hero;
