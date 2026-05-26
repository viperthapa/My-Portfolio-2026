import React, { useEffect, useState, useRef } from 'react';
import { Bot, Cpu, Award, ArrowUpRight } from 'lucide-react';

const TECH_BADGES = [
  { name: "Python", category: "backend" },
  { name: "Django", category: "backend" },
  { name: "FastAPI", category: "backend" },
  { name: "Flask", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "React.js", category: "frontend" },
  { name: "Redux", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "LangChain", category: "ai" },
  { name: "LLMs / RAG", category: "ai" },
  { name: "Semantic Search", category: "ai" },
  { name: "AWS (S3, IAM)", category: "devops" },
  { name: "Docker", category: "devops" },
  { name: "CI/CD & Sentry", category: "devops" }
];

const StatCard: React.FC<{ value: number; suffix: string; label: string }> = ({ value, suffix, label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        let start = 0;
        let duration = 2000;
        let startTime: number | null = null;

        const animate = (timestamp: number) => {
          if (!startTime) startTime = timestamp;
          const progress = Math.min((timestamp - startTime) / duration, 1);
          setCount(Math.floor(progress * (value - start) + start));
          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };
        requestAnimationFrame(animate);
        observer.disconnect();
      }
    }, { threshold: 0.1 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="glass-card glass-card-purple p-4 rounded-xl text-center transition-all hover:border-cyber-purple/45 relative select-none">
      <div className="absolute top-1 right-2 font-mono text-[7px] text-cyber-purple">STAT</div>
      <div className="text-2xl sm:text-3xl font-black font-display text-cyber-cyan glow-text-cyan">
        {count}{suffix}
      </div>
      <div className="text-[9px] sm:text-[10px] text-slate-500 dark:text-slate-400 font-mono tracking-widest uppercase mt-1">
        {label}
      </div>
    </div>
  );
};

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 relative overflow-hidden select-none">

      {/* Visual neon lines */}
      <div className="absolute right-0 top-10 w-[300px] h-[300px] bg-cyber-purple/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Module Title Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Overview<span className="text-cyber-purple">.</span>
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-cyber-cyan to-transparent mt-2 mx-auto md:mx-0"></div>
        </div>

        {/* Split Details Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Side: Avatar Holographic target scanner */}
          <div className="lg:col-span-5 flex justify-center relative">

            {/* Ambient backdrop glow */}
            <div className="absolute w-[220px] h-[220px] bg-cyber-purple/20 blur-[60px] rounded-full"></div>

            {/* The circular scanner container */}
            <div className="w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] relative rounded-full p-2 flex items-center justify-center">

              {/* Outer Counter-rotating target border circle */}
              <div className="absolute inset-0 rounded-full border border-dashed border-cyber-cyan/35 animate-[spin_30s_linear_infinite]"></div>

              {/* Inner Counter-rotating target border circle */}
              <div className="absolute inset-2 rounded-full border border-double border-cyber-purple/35 animate-[spin_20s_linear_infinite_reverse]"></div>

              {/* Digital HUD Target locks */}
              <span className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyber-cyan rounded-tl-lg"></span>
              <span className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cyber-cyan rounded-tr-lg"></span>
              <span className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-cyber-cyan rounded-bl-lg"></span>
              <span className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-cyber-cyan rounded-br-lg"></span>

              {/* Glowing ring under image */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-cyber-purple to-cyber-cyan opacity-40 blur-md pointer-events-none"></div>

              {/* Profile Image itself */}
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-cyber-cyan/60 z-10 relative bg-cyber-dark shadow-inner">
                <img
                  src="/ram.jpeg"
                  alt="Ram Kumar Thapa Avatar"
                  className="w-full h-full object-cover scale-102 hover:scale-105 transition-transform duration-700 pointer-events-none"
                />

                {/* Visual scanner overlay bar */}
                <div className="absolute left-0 w-full h-[3px] bg-cyber-cyan/60 shadow-[0_0_8px_#00f5d4] animate-[scanline-move_4s_linear_infinite] pointer-events-none"></div>
              </div>
            </div>
          </div>

          {/* Right Side: Professional Summary & Diagnostics */}
          <div className="lg:col-span-7 flex flex-col text-left justify-center">

            {/* Bio summary cards */}
            <div className="space-y-4 mb-8">
              <div className="flex gap-4 items-start">
                <div className="p-2 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/35 text-cyber-cyan shrink-0 mt-1">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-slate-800 dark:text-white text-sm sm:text-base mb-1">Senior Full-Stack Engineer & AI Architect</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Over 5 years of experience building, scaling, and deploying highly secure SaaS platforms for international markets, specifically within the demanding domain of US healthcare.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2 rounded-lg bg-cyber-purple/10 border border-cyber-purple/35 text-cyber-purple shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-slate-800 dark:text-white text-sm sm:text-base mb-1">AI Integration Specialist</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Pioneering semantic search modules, dense vector search databases, customized Retrieval-Augmented Generation (RAG) structures, and AI Agents Integration.
                  </p>
                </div>
              </div>
            </div>

            {/* Microchips / Tech stack badging */}
            <div className="mb-8">
              <div className="font-mono text-[9px] text-cyber-cyan tracking-wider uppercase mb-3 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                <span>Tech Stack</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {TECH_BADGES.map((tech) => (
                  <span
                    key={tech.name}
                    className={`px-3 py-1 rounded font-mono text-[10px] border flex items-center gap-1 hover:scale-105 transition-transform cursor-default ${tech.category === 'backend'
                        ? 'border-cyber-purple/30 bg-cyber-purple/5 text-cyber-purple glow-text-purple'
                        : tech.category === 'ai'
                          ? 'border-cyber-cyan/30 bg-cyber-cyan/5 text-cyber-cyan glow-text-cyan'
                          : tech.category === 'frontend'
                            ? 'border-cyber-pink/30 bg-cyber-pink/5 text-cyber-pink glow-text-pink'
                            : 'border-white/10 dark:border-white/10 border-slate-300 bg-white/5 text-slate-700 dark:text-slate-300'
                      }`}
                  >
                    <span>{tech.name}</span>
                    <ArrowUpRight className="w-2.5 h-2.5 opacity-60" />
                  </span>
                ))}
              </div>
            </div>

            {/* Numerical count stats dashboard */}
            <div className="grid grid-cols-2 gap-6">
              <StatCard value={5} suffix="+" label="Years Architecting" />
              <StatCard value={15} suffix="+" label="SaaS Platforms Deployed" />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
export default About;
