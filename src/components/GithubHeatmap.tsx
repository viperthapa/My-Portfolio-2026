import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GitCommit, Activity, RefreshCw, Layers } from 'lucide-react';

interface GridCell {
  date: string;
  count: number;
  message: string;
}

// Generate active mock grid data
const generateMockContributions = (): GridCell[][] => {
  const weeks: GridCell[][] = [];
  const today = new Date();
  
  // Create 53 weeks of data
  for (let w = 52; w >= 0; w--) {
    const week: GridCell[] = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(today);
      date.setDate(today.getDate() - (w * 7 + (6 - d)));
      
      // Random activity level favoring active (0: none, 1-4: activity)
      const randVal = Math.random();
      let count = 0;
      let msg = "No sync deployments.";
      
      if (randVal > 0.85) {
        count = 4;
        msg = `${Math.floor(Math.random() * 8) + 12} commits [LLM_AGENT_TRAINING_SYNC]`;
      } else if (randVal > 0.6) {
        count = 3;
        msg = `${Math.floor(Math.random() * 6) + 6} commits [DJANGO_API_OPTIMIZATION]`;
      } else if (randVal > 0.35) {
        count = 2;
        msg = `${Math.floor(Math.random() * 4) + 3} commits [REDIS_CACHE_SYNC]`;
      } else if (randVal > 0.15) {
        count = 1;
        msg = `${Math.floor(Math.random() * 2) + 1} commits [DOCKER_SEC_PATCH]`;
      }
      
      const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      week.push({ date: dateStr, count, message: msg });
    }
    weeks.push(week);
  }
  
  return weeks;
};

const CONTRIBUTION_GRID = generateMockContributions();

export const GithubHeatmap: React.FC = () => {
  const [hoveredCell, setHoveredCell] = useState<GridCell | null>(null);

  const getCellColor = (count: number) => {
    switch (count) {
      case 1: return 'bg-cyber-purple/20 border border-cyber-purple/30';
      case 2: return 'bg-cyber-purple/45 border border-cyber-purple/60';
      case 3: return 'bg-cyber-cyan/60 border border-cyber-cyan/70 glow-border-cyan';
      case 4: return 'bg-cyber-cyan border border-cyber-cyan glow-border-cyan';
      default: return 'bg-slate-200/50 dark:bg-white/5 border border-slate-300/40 dark:border-white/10';
    }
  };

  return (
    <section className="py-12 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Container Dashboard Card */}
        <div className="glass-card p-6 rounded-2xl">
          
          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/5 pb-4 mb-6 text-left">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded bg-cyber-cyan/10 border border-cyber-cyan/35 text-cyber-cyan">
                <GitCommit className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-base tracking-tight">Holographic Neural Contribution Pipeline</h3>
                <p className="text-[10px] text-slate-500 font-mono">PIPELINE_SYNCHRONIZER: ON</p>
              </div>
            </div>
            
            {/* Quick Metrics */}
            <div className="flex gap-4 font-mono text-[9px] text-[var(--text-muted)] select-none">
              <div className="flex items-center gap-1 border border-slate-200 dark:border-white/10 px-2 py-1 rounded bg-white/60 dark:bg-black/40 text-slate-700 dark:text-slate-300">
                <Activity className="w-3 h-3 text-green-400" />
                <span>SYNC_UPTIME: 99.98%</span>
              </div>
              <div className="flex items-center gap-1 border border-slate-200 dark:border-white/10 px-2 py-1 rounded bg-white/60 dark:bg-black/40 text-slate-700 dark:text-slate-300">
                <Layers className="w-3 h-3 text-cyber-cyan" />
                <span>EPHEMERAL_NODES: 4</span>
              </div>
            </div>
          </div>

          {/* Scrolling Grid Wrapper */}
          <div className="relative">
            
            {/* Live Pop-up Tooltip */}
            <div className="h-8 mb-2 flex items-center justify-center font-mono text-[10px] sm:text-xs">
              {hoveredCell ? (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="px-3 py-1 bg-cyber-dark border border-cyber-cyan/40 rounded text-cyber-cyan glow-text-cyan flex items-center gap-2"
                >
                  <RefreshCw className="w-3 h-3 animate-spin text-cyber-cyan" />
                  <span>{hoveredCell.date} — {hoveredCell.message}</span>
                </motion.div>
              ) : (
                <span className="text-slate-500 italic select-none">Hover over contribution quadrants to read repository logs.</span>
              )}
            </div>

            {/* Grid Container */}
            <div className="overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-cyber-cyan/30 scrollbar-track-transparent">
              <div className="flex gap-[4px] min-w-[760px] justify-between">
                
                {CONTRIBUTION_GRID.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[4px]">
                    {week.map((cell, dIdx) => (
                      <div
                        key={dIdx}
                        onMouseEnter={() => setHoveredCell(cell)}
                        onMouseLeave={() => setHoveredCell(null)}
                        className={`w-[11px] h-[11px] rounded-[2px] transition-all duration-200 cursor-none hover:scale-130 ${getCellColor(cell.count)}`}
                      />
                    ))}
                  </div>
                ))}

              </div>
            </div>

            {/* Grid Legends */}
            <div className="flex items-center justify-between font-mono text-[9px] text-slate-500 mt-3 select-none">
              <span>52 WEEKS DEP_SYNC</span>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                <span className="w-2.5 h-2.5 rounded-[1px] bg-slate-200/50 dark:bg-white/5 border border-slate-300/40 dark:border-white/10"></span>
                <span className="w-2.5 h-2.5 rounded-[1px] bg-cyber-purple/20 border border-cyber-purple/30"></span>
                <span className="w-2.5 h-2.5 rounded-[1px] bg-cyber-purple/45 border border-cyber-purple/60"></span>
                <span className="w-2.5 h-2.5 rounded-[1px] bg-cyber-cyan/60 border border-cyber-cyan/70"></span>
                <span className="w-2.5 h-2.5 rounded-[1px] bg-cyber-cyan border border-cyber-cyan"></span>
                <span>More</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
export default GithubHeatmap;
