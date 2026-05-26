import React, { useState } from 'react';
import { Calendar, Building, GraduationCap, ChevronRight, Terminal as TermIcon, Briefcase } from 'lucide-react';

interface TimelineNode {
  id: number;
  type: 'work' | 'edu';
  role: string;
  organization: string;
  duration: string;
  details: string[];
  specs: {
    syncCore: string;
    langUsed: string;
    efficiencyGain: string;
  };
}

const TIMELINE_DATA: TimelineNode[] = [
  {
    id: 1,
    type: 'work',
    role: "Freelance Full Stack Engineer",
    organization: "Freelance / Remote Contracts",
    duration: "Sep 2025 – Present",
    details: [
      "Engineered and deployed a custom, full-stack travel platform using Python, Django, and React to meet specific client business requirements.",
      "Developed a RAG-powered AI chat interface with FastAPI and React.js, integrating a vector database to seamlessly process, embed, and retrieve multi-format documents.",
      "Built an NLP-driven retail chatbot integrated with a SQL database to automate real-time customer inquiries regarding retail products, dynamic discounts, and inventory status."
    ],
    specs: { syncCore: "AI Agent & RAG Core", langUsed: "FastAPI, React.js, Vector DB", efficiencyGain: "Custom NLP Bots" }
  },
  {
    id: 2,
    type: 'work',
    role: "Software Engineer",
    organization: "Leapfrog Technology Inc.",
    duration: "Aug 2021 – Aug 2025",
    details: [
      "Developed and maintained a production SaaS healthcare platform for the US market using Python/Django and React.js under high security standards.",
      "Led team mentoring initiatives, conducted code reviews, conducted error telemetry using Sentry, and managed AWS deployments (S3, Secrets, IAM).",
      "Designed and built an Internship Examination Management System using Express.js and React.js with secure Auth0 user credentials.",
      "Wrote and validated comprehensive test suites using React Testing Library with Mocha and Chai, and contributed to client requirements analysis."
    ],
    specs: { syncCore: "HIPAA SaaS & Exam Core", langUsed: "Django, React, Express, AWS", efficiencyGain: "SaaS & Test Automation" }
  },
  {
    id: 3,
    type: 'work',
    role: "Software Engineer",
    organization: "Uptechsys Pvt. Ltd.",
    duration: "Feb 2021 – Nov 2021",
    details: [
      "Developed responsive web applications for government projects, real estate solutions, and advanced school management systems.",
      "Led a 10-member development team for a Real Estate Solution, delivering the project on time and within budget, and maintained direct client communication."
    ],
    specs: { syncCore: "Government Web Apps", langUsed: "PHP, Python, SQL, React", efficiencyGain: "Led 10 Developers" }
  },
  {
    id: 4,
    type: 'work',
    role: "Intern → Junior Developer",
    organization: "Calcgen Solutions",
    duration: "Nov 2019 – Dec 2020",
    details: [
      "Developed Django applications including mechanical engineering tools, the WWF Nepal Portal, and POS systems.",
      "Provided technical support and contributed to backend development initiatives."
    ],
    specs: { syncCore: "Django Tool Architect", langUsed: "Python, Django, PostgreSQL", efficiencyGain: "WWF Nepal Portal" }
  }
];

export const Timeline: React.FC = () => {
  const [selectedNodeId, setSelectedNodeId] = useState<number>(1);

  const activeNode = TIMELINE_DATA.find(n => n.id === selectedNodeId) || TIMELINE_DATA[0];

  return (
    <section id="timeline" className="py-20 relative overflow-hidden select-none">
      
      {/* Background visual graphics */}
      <div className="absolute left-0 bottom-10 w-[300px] h-[300px] bg-cyber-purple/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <div className="font-mono text-xs text-cyber-cyan tracking-widest uppercase mb-2">SYSTEM_CHRONOLOGY_LOGS</div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Work Experience<span className="text-cyber-purple">.</span>
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-cyber-cyan to-transparent mt-2 mx-auto md:mx-0"></div>
        </div>

        {/* Timeline Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Interactive Timeline Node Connectors */}
          <div className="lg:col-span-7 flex flex-col relative text-left">
            
            {/* The vertical glowing connector line */}
            <div className="absolute left-6 top-4 bottom-4 w-[2px] bg-gradient-to-b from-cyber-cyan via-cyber-purple to-cyber-pink/20"></div>

            <div className="space-y-8 select-none">
              {TIMELINE_DATA.map((node) => {
                const isSelected = selectedNodeId === node.id;
                
                const activeGlowClass = isSelected 
                  ? node.type === 'work'
                    ? 'shadow-[0_0_12px_#9d4edd] border-[#9d4edd]'
                    : 'shadow-[0_0_12px_#00f5d4] border-[#00f5d4]'
                  : 'border-slate-200 dark:border-white/10';

                return (
                  <div 
                    key={node.id}
                    onClick={() => {
                      try {
                        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
                        const ctx = new AudioContextClass();
                        if (ctx.state !== 'suspended') {
                          const osc = ctx.createOscillator();
                          const gain = ctx.createGain();
                          osc.connect(gain);
                          gain.connect(ctx.destination);
                          osc.frequency.value = 650 + node.id * 80;
                          gain.gain.setValueAtTime(0.01, ctx.currentTime);
                          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);
                          osc.start();
                          osc.stop(ctx.currentTime + 0.05);
                        }
                      } catch(e){}
                      setSelectedNodeId(node.id);
                    }}
                    className={`flex items-start gap-6 cursor-pointer pl-2 relative transition-all group`}
                  >
                    {/* Glowing Bullet icon */}
                    <div 
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border bg-slate-100 dark:bg-cyber-dark z-10 transition-all ${activeGlowClass}`}
                    >
                      {node.type === 'work' 
                        ? <Briefcase className={`w-4 h-4 ${isSelected ? 'text-cyber-purple' : 'text-slate-500'}`} /> 
                        : <GraduationCap className={`w-4 h-4 ${isSelected ? 'text-cyber-cyan' : 'text-slate-500'}`} />
                      }
                    </div>

                    {/* Timeline text preview box */}
                    <div className={`flex-1 glass-card p-4 rounded-xl transition-all duration-300 ${
                      isSelected 
                        ? node.type === 'work'
                          ? 'border-cyber-purple/35 bg-cyber-purple/5'
                          : 'border-cyber-cyan/35 bg-cyber-cyan/5'
                        : 'hover:border-white/15 dark:hover:border-white/20 hover:border-slate-300'
                    }`}>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 font-mono text-[9px] text-slate-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {node.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Building className="w-3 h-3" />
                          {node.organization}
                        </span>
                      </div>
                      
                      <h3 className="font-display font-bold text-slate-800 dark:text-white text-sm sm:text-base mb-1 group-hover:text-cyber-cyan transition-colors">
                        {node.role}
                      </h3>
                      
                      <div className="font-mono text-[9px] text-cyber-cyan/85 mt-2 flex items-center gap-1">
                        <span>Check telemetry details</span>
                        <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Right Column: Dynamic Timeline Node Diagnostic Blueprint */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            
            <div className={`glass-card p-6 rounded-2xl border transition-all duration-500 ${
              activeNode.type === 'work' ? 'border-cyber-purple/35' : 'border-cyber-cyan/35'
            }`}>
              
              {/* Diagnostic Top Header */}
              <div className="flex items-center justify-between font-mono text-[9px] border-b border-white/10 pb-3 mb-4 select-none">
                <div className="flex items-center gap-1.5 text-cyber-cyan">
                  <TermIcon className="w-4 h-4 text-cyber-cyan animate-pulse" />
                  <span>NODE_SPEC_METRICS</span>
                </div>
                <span className="text-green-400">ACTIVE</span>
              </div>

              {/* Header Title */}
              <div className="text-left mb-6">
                <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">
                  {activeNode.organization}
                </div>
                <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-base sm:text-lg tracking-tight">
                  {activeNode.role}
                </h3>
                <span className="inline-block mt-2 font-mono text-[8px] border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded">
                  {activeNode.duration}
                </span>
              </div>

              {/* Accomplishments details bullet points */}
              <div className="text-left space-y-3 mb-6">
                <div className="font-mono text-[9px] text-cyber-purple font-bold tracking-wider select-none uppercase">
                  ACCOMPLISHMENT_FLOWS:
                </div>
                {activeNode.details.map((detail, idx) => (
                  <div key={idx} className="flex gap-2 items-start text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans font-normal">
                    <span className="text-cyber-cyan shrink-0 mt-1 select-none font-bold">»</span>
                    <span>{detail}</span>
                  </div>
                ))}
              </div>

              {/* Telemetry specs details */}
              <div className="border-t border-white/10 pt-4 text-left">
                <div className="font-mono text-[9px] text-cyber-cyan font-bold tracking-wider select-none uppercase mb-3">
                  NODE_SPEC_TELEMETRY:
                </div>
                <div className="grid grid-cols-3 gap-2 font-mono text-[8px] text-slate-500">
                  <div className="bg-slate-100 dark:bg-black/25 border border-slate-200 dark:border-white/5 p-2 rounded">
                    <div className="text-slate-900 dark:text-white font-bold mb-0.5">{activeNode.specs.syncCore}</div>
                    <div>SYNC CORE</div>
                  </div>
                  <div className="bg-slate-100 dark:bg-black/25 border border-slate-200 dark:border-white/5 p-2 rounded">
                    <div className="text-slate-900 dark:text-white font-bold mb-0.5">{activeNode.specs.langUsed}</div>
                    <div>LANGUAGES</div>
                  </div>
                  <div className="bg-slate-100 dark:bg-black/25 border border-slate-200 dark:border-white/5 p-2 rounded">
                    <div className="text-green-500 font-bold mb-0.5">{activeNode.specs.efficiencyGain}</div>
                    <div>IMPROVEMENT</div>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
export default Timeline;
