import React, { useEffect, useState, useRef } from 'react';
import { Server, Globe, Bot, Cloud } from 'lucide-react';

interface SkillDomain {
  title: string;
  icon: 'backend' | 'frontend' | 'ai' | 'devops';
  technologies: string[];
  diagnosticScore: number;
  color: string;
  glow: string;
  accentClass: string;
}

const DOMAINS: SkillDomain[] = [
  {
    title: "Backend Engine",
    icon: 'backend',
    technologies: ["Python", "Django", "FastAPI", "Flask", "PostgreSQL"],
    diagnosticScore: 96,
    color: "#9d4edd",
    glow: "rgba(157, 78, 221, 0.4)",
    accentClass: "border-cyber-purple/35 text-cyber-purple bg-cyber-purple/5"
  },
  {
    title: "Frontend UI",
    icon: 'frontend',
    technologies: ["React.js", "Redux", "JavaScript", "Tailwind CSS"],
    diagnosticScore: 90,
    color: "#f72585",
    glow: "rgba(247, 37, 133, 0.4)",
    accentClass: "border-cyber-pink/35 text-cyber-pink bg-cyber-pink/5"
  },
  {
    title: "AI & Automation",
    icon: 'ai',
    technologies: ["LLMs", "RAG Pipelines", "LangChain", "Semantic Search"],
    diagnosticScore: 94,
    color: "#00f5d4",
    glow: "rgba(0, 245, 212, 0.4)",
    accentClass: "border-cyber-cyan/35 text-cyber-cyan bg-cyber-cyan/5"
  },
  {
    title: "Cloud & DevOps",
    icon: 'devops',
    technologies: ["AWS (S3, IAM)", "Docker", "CI/CD", "Sentry"],
    diagnosticScore: 88,
    color: "#0077b6",
    glow: "rgba(0, 119, 182, 0.4)",
    accentClass: "border-cyber-blue/35 text-cyber-blue bg-cyber-blue/5"
  }
];

const DiagnosticDomainCard: React.FC<{ domain: SkillDomain; index: number; animate: boolean }> = ({ 
  domain, 
  index, 
  animate 
}) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!animate) return;
    let start = 0;
    let duration = 1500;
    let startTime: number | null = null;
    
    const animateScore = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setVal(Math.floor(progress * (domain.diagnosticScore - start) + start));
      if (progress < 1) {
        requestAnimationFrame(animateScore);
      }
    };
    requestAnimationFrame(animateScore);
  }, [animate, domain.diagnosticScore]);

  const getIcon = () => {
    switch (domain.icon) {
      case 'backend': return <Server className="w-5 h-5" />;
      case 'frontend': return <Globe className="w-5 h-5" />;
      case 'ai': return <Bot className="w-5 h-5" />;
      default: return <Cloud className="w-5 h-5" />;
    }
  };

  return (
    <div className={`glass-card p-6 rounded-2xl border transition-all duration-500 hover:scale-103 text-left relative flex flex-col justify-between ${domain.accentClass} hover:shadow-lg`}>
      <div className="absolute top-2 right-2 text-[7px] font-mono text-slate-500">DOM_SYNC_0{index + 1}</div>
      
      <div>
        {/* Domain Icon & Title */}
        <div className="flex items-center gap-3 mb-4 select-none">
          <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/5 flex items-center justify-center text-slate-800 dark:text-white">
            {getIcon()}
          </div>
          <div>
            <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-base tracking-tight">{domain.title}</h3>
            <span className="font-mono text-[8px] uppercase tracking-widest text-slate-500">ENGINEERING_MODULE</span>
          </div>
        </div>

        {/* Tech checklist pills */}
        <div className="flex flex-wrap gap-1.5 mb-6 select-none">
          {domain.technologies.map((t) => (
            <span key={t} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/5 font-mono text-[9px] text-slate-700 dark:text-slate-300">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Diagnostic progress metrics */}
      <div className="border-t border-white/10 pt-4 flex items-center justify-between">
        <div className="flex-1 mr-4">
          <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 mb-1">
            <span>DIAG_INTEGRITY</span>
            <span className="font-bold text-slate-700 dark:text-slate-300">{val}%</span>
          </div>
          {/* Progress bar line */}
          <div className="w-full bg-white/10 dark:bg-white/5 h-1.5 rounded-full overflow-hidden relative">
            <div 
              className="h-full rounded-full transition-all duration-75"
              style={{ 
                width: `${val}%`, 
                backgroundColor: domain.color,
                boxShadow: `0 0 6px ${domain.glow}`
              }}
            />
          </div>
        </div>
        <div className="font-mono text-[8px] border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-black/35 px-1.5 py-0.5 rounded text-green-600 dark:text-green-400 select-none animate-pulse shrink-0">
          OK
        </div>
      </div>
    </div>
  );
};

export const Skills: React.FC = () => {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setAnimate(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-20 relative overflow-hidden select-none">
      
      {/* Background visual bursts */}
      <div className="absolute left-0 top-1/4 w-[300px] h-[300px] bg-cyber-cyan/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Technical Domain <span className="text-cyber-cyan"></span>
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-cyber-purple to-transparent mt-2 mx-auto md:mx-0"></div>
        </div>

        {/* 4-Domain Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {DOMAINS.map((domain, idx) => (
            <DiagnosticDomainCard 
              key={domain.title} 
              domain={domain} 
              index={idx} 
              animate={animate} 
            />
          ))}
        </div>

      </div>
    </section>
  );
};
export default Skills;
