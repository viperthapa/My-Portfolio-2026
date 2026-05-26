import React from 'react';
import { Compass, Video, ShieldCheck, Award } from 'lucide-react';

export const ViperCreations: React.FC = () => {
  
  return (
    <section id="viper" className="py-20 relative overflow-hidden select-none">
      {/* Background glow overlay */}
      <div className="absolute right-0 bottom-1/4 w-[350px] h-[350px] bg-cyber-pink/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute left-10 top-1/3 w-[250px] h-[250px] bg-cyber-cyan/5 rounded-full blur-[90px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center justify-center md:justify-start gap-2">
            <Compass className="w-8 h-8 text-cyber-pink animate-spin-slow" />
            Viper Creations<span className="text-cyber-pink">.</span>
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-cyber-pink to-transparent mt-2 mx-auto md:mx-0"></div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center select-none">
          
          {/* Left: The scenic expedition image displaying Royal Enfield under Nepal peaks */}
          <div className="lg:col-span-6 relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyber-pink to-cyber-purple rounded-2xl opacity-20 blur-lg pointer-events-none"></div>
            
            <div className="glass-card p-2 rounded-2xl border border-cyber-pink/20 overflow-hidden relative group">
              <img 
                src="/expedition.png" 
                alt="Royal Enfield Hunter 350 in Manang, Nepal"
                className="w-full h-auto rounded-xl object-cover hover:scale-102 transition-transform duration-700 pointer-events-none shadow-2xl"
              />
              {/* Telemetry coordinate overlays on image */}
              <div className="absolute bottom-4 left-4 z-10 font-mono text-[8px] bg-black/60 text-cyber-cyan border border-cyber-cyan/35 px-2 py-0.5 rounded tracking-widest pointer-events-none">
                COORD: 28.6600° N, 84.0200° E — ALT: 3,519m [MANANG_NEPAL]
              </div>
            </div>
          </div>

          {/* Right: The Brand Description, Why it makes you a superior developer */}
          <div className="lg:col-span-6 text-left flex flex-col justify-center">
            
            <div className="flex items-center gap-1.5 border border-cyber-pink/35 px-2.5 py-1 rounded bg-cyber-pink/5 font-mono text-[9px] text-cyber-pink w-fit mb-4 select-none">
              <Video className="w-3.5 h-3.5 animate-pulse text-cyber-pink" />
              <span>VLOGGING_EXPEDITION_ACTIVE </span>
            </div>

            <h3 className="font-display font-extrabold text-slate-800 dark:text-white text-lg tracking-tight mb-4 select-none">
              Where Engineering Meets Adventure
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-sans leading-relaxed mb-6">
              Viper Creations is my creative travel and vlogging brand representing my ride with bike across the different places in  Nepal. Under this brand, I document expeditions through rough mountain trails.
            </p>

            {/* Travel stats and skills mapping */}
            <div className="space-y-4 mb-8">
              
              <div className="flex gap-4 items-start">
                <div className="p-2 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/35 text-cyber-cyan shrink-0 mt-1">
                  <Award className="w-4 h-4 text-cyber-cyan" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800 dark:text-white text-xs sm:text-sm mb-1">Excellent Communication & Storytelling</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans font-normal">
                    Scripting travel guides, capturing aerial drone shots, and editing high-resolution video streams helps me articulate architectural concepts and mentor developer squads clearly.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2 rounded-lg bg-cyber-purple/10 border border-cyber-purple/35 text-cyber-purple shrink-0 mt-1">
                  <ShieldCheck className="w-4 h-4 text-cyber-purple" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800 dark:text-white text-xs sm:text-sm mb-1">Planning, Resilience & Extreme Discipline</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans font-normal">
                    Orchestrating high-altitude logistics (fuel, weather shifts, off-grid gear maintenance) requires the exact same focus and debugging foresight needed to deploy redundant server nodes and maintain high-security HIPAA healthcare pipelines.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
export default ViperCreations;
