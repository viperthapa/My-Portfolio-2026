import React from 'react';
import { ShieldCheck, Database, Cpu } from 'lucide-react';

interface Cert {
  id: number;
  title: string;
  issuer: string;
  date: string;
  regId: string;
  icon: 'aws' | 'django' | 'ai';
}

const CERTS: Cert[] = [
  {
    id: 1,
    title: "AWS Certified Solution Specialist",
    issuer: "Amazon Web Services (AWS)",
    date: "MARCH 2025",
    regId: "REG_ID: AWS-908234-CORE",
    icon: 'aws'
  },
  {
    id: 2,
    title: "Python Django Core Architect Specialist",
    issuer: "Django Software Association Core",
    date: "NOVEMBER 2024",
    regId: "REG_ID: DJANGO-88203-SEC",
    icon: 'django'
  },
  {
    id: 3,
    title: "LangChain AI Neural Orchestrator",
    issuer: "LangChain AI System Association",
    date: "JANUARY 2025",
    regId: "REG_ID: LANG-40982-SYN",
    icon: 'ai'
  }
];

export const Certifications: React.FC = () => {
  return (
    <section className="py-20 relative overflow-hidden select-none">
      
      {/* Background glowing particles */}
      <div className="absolute right-0 top-1/2 w-[250px] h-[250px] bg-cyber-cyan/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <div className="font-mono text-xs text-cyber-cyan tracking-widest uppercase mb-2">SECURE_CERTIFICATION_DECK</div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Security Certifications<span className="text-cyber-cyan">.</span>
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-cyber-cyan to-transparent mt-2"></div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 select-none">
          {CERTS.map((cert) => {
            const cardColorClass = cert.icon === 'aws' 
              ? 'glass-card-purple border-cyber-purple/20' 
              : cert.icon === 'django'
                ? 'glass-card-pink border-cyber-pink/20'
                : 'glass-card-cyan border-cyber-cyan/20';

            return (
              <div
                key={cert.id}
                className={`glass-card p-6 rounded-2xl border transition-all duration-300 hover:scale-105 cursor-pointer relative group flex flex-col items-center text-center overflow-hidden ${cardColorClass}`}
              >
                
                {/* Neon scan line on hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-1/2 -translate-y-full group-hover:animate-[scanline-move_2.5s_linear_infinite] pointer-events-none -z-10"></div>
                
                {/* Badge Issuer Icon */}
                <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-6 bg-black/45 border relative`}>
                  <div className="absolute -inset-1 rounded-full bg-inherit opacity-20 blur-sm group-hover:scale-110 transition-transform"></div>
                  {cert.icon === 'aws' && <ShieldCheck className="w-6 h-6 text-cyber-purple glow-text-purple" />}
                  {cert.icon === 'django' && <Database className="w-6 h-6 text-cyber-pink glow-text-pink" />}
                  {cert.icon === 'ai' && <Cpu className="w-6 h-6 text-cyber-cyan glow-text-cyan" />}
                </div>

                {/* Badge description */}
                <div className="flex-1 flex flex-col justify-between">
                  <div className="mb-4">
                    <h3 className="font-display font-bold text-white text-sm sm:text-base leading-snug group-hover:text-cyber-cyan transition-colors mb-1.5">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-[9px] text-slate-500 uppercase tracking-widest">
                      ISSUER: {cert.issuer}
                    </p>
                  </div>

                  {/* Date & System verification code */}
                  <div className="border-t border-white/5 pt-4">
                    <span className="inline-block font-mono text-[8px] text-cyber-cyan border border-cyber-cyan/30 px-2 py-0.5 rounded bg-cyber-cyan/5 mb-2 select-none">
                      {cert.date}
                    </span>
                    <div className="font-mono text-[8px] text-slate-600 block">
                      {cert.regId}
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
export default Certifications;
