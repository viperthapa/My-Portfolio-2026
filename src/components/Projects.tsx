import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Cpu, Code2, Server, Globe, FileText, Database, X, Activity, Terminal as TermIcon } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: 'backend' | 'ai' | 'fullstack';
  description: string;
  tools: string[];
  githubUrl: string;
  liveUrl: string;
  stats: {
    commits: number;
    health: string;
    lines: string;
  };
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "The Intelligent RAG System",
    category: "ai",
    description: "Neural knowledge ingestion pipeline parsing multi-format corporate files. Uses dense SentenceTransformers, LangChain agent executors, and Pinecone vector indexing to achieve sub-80ms RAG semantic answers.",
    tools: ["FastAPI", "React.js", "Vector DBs", "LangChain", "SentenceTransformers"],
    githubUrl: "",
    liveUrl: "",
    stats: { commits: 142, health: "99.9%", lines: "14.2k" }
  },
  {
    id: 2,
    title: "Retail Shop Bot",
    category: "ai",
    description: "Intelligent commerce conversational assistant integrating NLP parsers and direct database query builders to automate stock counts, inventory checking, and dynamic discount calculations on-the-fly.",
    tools: ["NLP Core", "SQL Core", "Django Framework", "PostgreSQL", "Docker"],
    githubUrl: "",
    liveUrl: "",
    stats: { commits: 88, health: "98.7%", lines: "6.8k" }
  },
  {
    id: 3,
    title: "SaaS Healthcare Platform",
    category: "fullstack",
    description: "Served as Fullstack Developer & Team Mentor maintaining a production-grade patient management system for the US healthcare market, enforcing high HIPAA security standards, Auth0 protocols, and Sentry tracking.",
    tools: ["Django", "React.js", "Auth0 Security", "Sentry", "AWS Cloud", "Docker"],
    githubUrl: "",
    liveUrl: "",
    stats: { commits: 118, health: "99.9%", lines: "10.4k" }
  }
];

const PROJECT_LOGS: Record<number, string[]> = {
  1: [
    "INITIALIZING VECTOR ENGINE CLUSTER...",
    "CONNECTING PINECONE VECTOR NODE... SUCCESS (12ms)",
    "LOADING DENSE SENTENCETRANSFORMERS PARSER...",
    "WEIGHTS INDEX SYNCHRONIZED (1,250ms)",
    "MOUNTING LANGCHAIN EXECUTION CONTEXT...",
    "CONSTRUCTING AGENT ROUTER PIPELINE...",
    "ESTABLISHING METRIC API CHANNELS...",
    "PINGING LOCALHOST:8000/API/V1/RAG... OK (6ms)",
    "SYSTEM STATUS: ONLINE. SUB-80ms QUERY INTEGRITY."
  ],
  2: [
    "SYNCING NLP DICTIONARY ENGINE...",
    "LOADING SPACY INTENT CLASSIFIER... SUCCESS (22ms)",
    "ESTABLISHING SECURE POSTGRES CONNECTION...",
    "DB ROUTER INTEGRATION POOL: 20 NODES ONLINE",
    "VERIFYING STOCK LOGISTICS API INTEGRITY...",
    "COMPILING AUTO-DISCOUNT RECURSIVE FUNCTION...",
    "RUNNING INVENTORY SIMULATION PROTOCOL...",
    "DATA FEEDBACK RETRIEVAL: OK",
    "SYSTEM STATUS: ONLINE. 98.7% INTENT PRECISION."
  ],
  3: [
    "ESTABLISHING HIPAA SECURITY SANITIZERS...",
    "ESTABLISHING SECURE AUTH0 PROTOCOL HANDSHAKE... PASS",
    "DECRYPTING CORE PATIENT-DATABASE ENDPOINT...",
    "ENCRYPTING DATA-AT-REST CORE LAYERS... AES_256",
    "DOCKER CONTAINER BOOT SEQUENCE IN AWS CLUSTER...",
    "LAUNCHING 3 REDUNDANT SERVICE HOST NODES...",
    "CONFIGURING TELESCOPE SENTRY ERROR AGENT...",
    "HEALTH DIODE TELEMETRY REPORT... GREEN",
    "SYSTEM STATUS: SECURE. 99.9% SAAS UPTIME SLA."
  ],
  4: [
    "MOUNTING MULTI-TENANT TRAVEL ROUTING ENGINE...",
    "ESTABLISHING PAYMENT SYSTEM SYNC PORT...",
    "CONNECTING STRIPE CORE VERIFICATION GATEWAY... OK",
    "PRE-COMPILING PDF ITINERARY GENERATOR UTILS...",
    "PRE-CACHING HOTEL FLIGHT SCHEDULERS IN REDIS...",
    "VERIFYING TRANSACTIONS SECURITY VAULTS...",
    "CALCULATING AUTOMATED CURRENCY DEVIATIONS... OK",
    "PING BACKEND API... COMPLIANT (18ms)",
    "SYSTEM STATUS: ONLINE. 99.2% TRANSACTION STABILITY."
  ]
};

// Interactive DOM-Animated Pipeline showing Documents -> Embedding -> Vector DB
const RAGPipelineAnimation: React.FC = () => {
  return (
    <div className="w-full bg-slate-100 dark:bg-black/35 border border-slate-200 dark:border-white/5 rounded-xl p-3 flex items-center justify-around font-mono text-[8px] text-slate-600 dark:text-slate-500 my-4 select-none relative overflow-hidden h-[56px] border-cyber-cyan/35">

      {/* Node 1: Doc */}
      <div className="flex flex-col items-center gap-1 shrink-0 z-10">
        <FileText className="w-4 h-4 text-cyber-purple animate-pulse" />
        <span className="text-slate-800 dark:text-white font-semibold">DOCUMENTS</span>
      </div>

      {/* Pathway 1: Flow line */}
      <div className="flex-1 h-[2px] bg-slate-800 relative overflow-hidden mx-1 max-w-[50px]">
        <div className="absolute top-0 w-2 h-[2px] bg-cyber-purple animate-[pipeline-flow_2s_linear_infinite]" />
      </div>

      {/* Node 2: Embedder Chip */}
      <div className="flex flex-col items-center gap-1 shrink-0 z-10 border border-cyber-cyan/40 bg-slate-100 dark:bg-cyber-dark/80 px-2 py-0.5 rounded shadow">
        <Cpu className="w-4 h-4 text-cyber-cyan" />
        <span className="text-cyber-cyan font-bold">EMBEDDER</span>
      </div>

      {/* Pathway 2: Flow line */}
      <div className="flex-1 h-[2px] bg-slate-800 relative overflow-hidden mx-1 max-w-[50px]">
        <div className="absolute top-0 w-2 h-[2px] bg-cyber-cyan animate-[pipeline-flow_2s_linear_infinite_0.8s]" />
      </div>

      {/* Node 3: Vector DB */}
      <div className="flex flex-col items-center gap-1 shrink-0 z-10">
        <Database className="w-4 h-4 text-cyber-pink animate-pulse" />
        <span className="text-slate-800 dark:text-white font-semibold">VECTOR_DB</span>
      </div>

      {/* Flow keyframe style inject */}
      <style>{`
        @keyframes pipeline-flow {
          0% { left: -20%; }
          100% { left: 120%; }
        }
      `}</style>
    </div>
  );
};

// Interactive DOM-Animated Client-Server-DB Flow for Fullstack / Backend
const DataStreamAnimation: React.FC = () => {
  return (
    <div className="w-full bg-slate-100 dark:bg-black/35 border border-slate-200 dark:border-white/5 rounded-xl p-3 flex items-center justify-around font-mono text-[8px] text-slate-600 dark:text-slate-500 my-4 select-none relative overflow-hidden h-[56px] border-cyber-pink/35">
      {/* Node 1: CLIENT */}
      <div className="flex flex-col items-center gap-1 shrink-0 z-10">
        <Globe className="w-4 h-4 text-cyber-pink animate-pulse" />
        <span className="text-slate-800 dark:text-white font-semibold">CLIENT_UI</span>
      </div>

      {/* Pathway 1 */}
      <div className="flex-1 h-[2px] bg-slate-800 relative overflow-hidden mx-1 max-w-[50px]">
        <div className="absolute top-0 w-2 h-[2px] bg-cyber-pink animate-[pipeline-flow_1.5s_linear_infinite]" />
      </div>

      {/* Node 2: SERVER */}
      <div className="flex flex-col items-center gap-1 shrink-0 z-10 border border-cyber-purple/40 bg-slate-100 dark:bg-cyber-dark/80 px-2 py-0.5 rounded shadow">
        <Server className="w-4 h-4 text-cyber-purple" />
        <span className="text-cyber-purple font-bold">API_GATE</span>
      </div>

      {/* Pathway 2 */}
      <div className="flex-1 h-[2px] bg-slate-800 relative overflow-hidden mx-1 max-w-[50px]">
        <div className="absolute top-0 w-2 h-[2px] bg-cyber-purple animate-[pipeline-flow_1.5s_linear_infinite_0.6s]" />
      </div>

      {/* Node 3: DB */}
      <div className="flex flex-col items-center gap-1 shrink-0 z-10">
        <Database className="w-4 h-4 text-cyber-cyan animate-pulse" />
        <span className="text-slate-800 dark:text-white font-semibold">DB_CLUSTER</span>
      </div>
    </div>
  );
};

// Simulated Interactive Diagnostics Console Modal
const HolographicDiagnosticsConsole: React.FC<{
  project: Project;
  onClose: () => void;
}> = ({ project, onClose }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [bootComplete, setBootComplete] = useState(false);
  const [activeCheckText, setActiveCheckText] = useState("ESTABLISHING LINK...");
  const consoleEndRef = useRef<HTMLDivElement | null>(null);

  // Sound generator
  const playPitchSound = (pitch = 850, length = 0.015) => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      if (ctx.state === 'suspended') return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitch, ctx.currentTime);
      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + length);
      osc.start();
      osc.stop(ctx.currentTime + length);
    } catch (e) { }
  };

  useEffect(() => {
    let logIdx = 0;
    const projectLogs = PROJECT_LOGS[project.id] || ["INITIALIZING DIAGNOSTICS LAYER...", "DEPLOYMENT SUCCESS."];

    // Initial beep
    playPitchSound(600, 0.04);

    const logInterval = setInterval(() => {
      if (logIdx < projectLogs.length) {
        const nextLog = projectLogs[logIdx];
        setLogs(prev => [...prev, `[SYS_LOG] ${nextLog}`]);
        setProgress(Math.floor(((logIdx + 1) / projectLogs.length) * 100));

        // Dynamic loading phase text
        if (logIdx < 3) setActiveCheckText("SYNCHRONIZING SYSTEM CHANNELS...");
        else if (logIdx < 6) setActiveCheckText("RUNNING NEURAL INTEGRITY CHECKS...");
        else setActiveCheckText("PINGING DEPLOYMENT ENDPOINTS...");

        playPitchSound(800 + logIdx * 60, 0.02);
        logIdx++;
      } else {
        clearInterval(logInterval);
        setBootComplete(true);
        setActiveCheckText("DIAGNOSTICS VERIFIED. SYSTEM SECURE.");
        // Double success chirp
        setTimeout(() => playPitchSound(1200, 0.06), 50);
        setTimeout(() => playPitchSound(1500, 0.08), 120);
      }
    }, 450);

    return () => clearInterval(logInterval);
  }, [project]);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md select-none font-mono">
      <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-2xl bg-cyber-dark/95 border border-cyber-cyan/30 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(0,245,212,0.25)] flex flex-col h-[480px] z-10"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-cyber-cyan/20 bg-black/60">
          <div className="flex items-center gap-2">
            <TermIcon className="w-4 h-4 text-cyber-cyan animate-pulse" />
            <span className="text-white font-bold font-display text-[10px] tracking-widest uppercase">
              HOLOGRAPHIC SYSTEM DEPLOYMENT TELEMETRY
            </span>
          </div>
          <button
            onClick={() => {
              playPitchSound(500, 0.03);
              onClose();
            }}
            className="p-1 rounded bg-white/5 hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-colors border border-white/5 cursor-none"
            title="Terminate Diagnostic Link"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Diagnostic Monitor Area */}
        <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-4 scrollbar-thin scrollbar-thumb-cyber-cyan/20">

          {/* Metadata Display */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[8px] bg-white/5 border border-white/5 p-3 rounded-lg text-slate-400">
            <div>
              <div className="text-slate-500 font-bold mb-0.5">TARGET PROJECT</div>
              <div className="text-white font-semibold text-[9px]">{project.title}</div>
            </div>
            <div>
              <div className="text-slate-500 font-bold mb-0.5">SYSTEM ARCHITECTURE</div>
              <div className="text-cyber-cyan uppercase font-semibold text-[9px]">{project.category} CORE</div>
            </div>
            <div>
              <div className="text-slate-500 font-bold mb-0.5">EST. DB INTEGRITY</div>
              <div className="text-green-400 font-semibold text-[9px]">{project.stats.health}</div>
            </div>
            <div>
              <div className="text-slate-500 font-bold mb-0.5">COMPILER DECK</div>
              <div className="text-cyber-purple font-semibold text-[9px]">v4.0.26-ACTIVE</div>
            </div>
          </div>

          {/* Progress Bar & Status */}
          <div className="bg-black/35 border border-white/5 p-4 rounded-lg">
            <div className="flex justify-between items-center text-[9px] mb-2">
              <span className="text-slate-400 font-bold tracking-wider">{activeCheckText}</span>
              <span className="text-cyber-cyan font-black">{progress}%</span>
            </div>

            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden relative border border-white/5">
              <div
                className="h-full rounded-full transition-all duration-300 bg-gradient-to-r from-cyber-purple to-cyber-cyan"
                style={{
                  width: `${progress}%`,
                  boxShadow: `0 0 10px rgba(0, 245, 212, 0.4)`
                }}
              />
            </div>
          </div>

          {/* Rolling Console Output */}
          <div className="flex-1 bg-black/65 border border-cyber-cyan/15 rounded-lg p-4 font-mono text-[9px] text-green-400 leading-relaxed overflow-y-auto max-h-[160px] flex flex-col gap-1 shadow-inner scrollbar-thin scrollbar-thumb-green-400/25">
            {logs.map((log, idx) => (
              <div key={idx} className="break-all flex items-start gap-1.5 animate-[fadeIn_0.15s_ease-out]">
                <span className="text-green-500/50 shrink-0 font-bold">»</span>
                <span>{log}</span>
              </div>
            ))}
            <div ref={consoleEndRef} />
          </div>

          {/* Diagnostics Completion Flashing Signal */}
          <AnimatePresence>
            {bootComplete && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex items-center justify-between border border-cyber-cyan/35 bg-cyber-cyan/5 p-3 rounded-lg text-cyber-cyan text-[9px] animate-pulse shadow-[0_0_15px_rgba(0,245,212,0.1)]"
              >
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 animate-spin-slow" />
                  <div className="text-left">
                    <div className="font-extrabold uppercase tracking-widest text-[10px]">VERIFIED SYSTEM INTEGRITY</div>
                    <div className="text-slate-400 text-[8px] font-normal mt-0.5">All local diagnostics and container nodes reports fully operational.</div>
                  </div>
                </div>
                <div className="font-black border border-cyber-cyan/50 px-2 py-0.5 rounded text-cyber-cyan select-none bg-cyber-cyan/10">
                  SECURE
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Modal Footer Controls */}
        <div className="px-6 py-4 border-t border-cyber-cyan/20 bg-black/60 flex items-center justify-between text-[8px] text-slate-500">
          <div>ENCRYPTION SYSTEM: AES_256_ACTIVE</div>
          <button
            onClick={() => {
              playPitchSound(500, 0.03);
              onClose();
            }}
            className="px-4 py-2 border border-cyber-cyan/35 hover:border-cyber-cyan bg-cyber-cyan/5 hover:bg-cyber-cyan/15 text-cyber-cyan hover:text-white font-bold rounded-lg uppercase transition-all tracking-wider text-[9px] cursor-none"
          >
            Close Session
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const TiltCard: React.FC<{
  project: Project;
  onDiagnose: () => void;
}> = ({ project, onDiagnose }) => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCoords({ x, y });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ x: 0, y: 0 });
  };

  const tiltX = coords.y * -10;
  const tiltY = coords.x * 10;

  const cardBorderClass = project.category === 'ai'
    ? 'hover:border-cyber-cyan/50 glass-card-cyan'
    : project.category === 'backend'
      ? 'hover:border-cyber-purple/50 glass-card-purple'
      : 'hover:border-cyber-pink/50 glass-card-pink';

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`glass-card p-6 rounded-2xl transition-all duration-300 relative select-none flex flex-col justify-between h-[360px] shadow-2xl cursor-pointer ${cardBorderClass}`}
      style={{
        transform: isHovered
          ? `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transition: isHovered ? 'none' : 'transform 0.5s ease-out, border-color 0.3s'
      }}
    >

      {/* HUD category indicator */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/5 pb-2.5 mb-2 font-mono text-[8px] text-slate-500">
        <div className="flex items-center gap-1.5">
          {project.category === 'ai' && <Cpu className="w-3.5 h-3.5 text-cyber-cyan" />}
          {project.category === 'backend' && <Server className="w-3.5 h-3.5 text-cyber-purple" />}
          {project.category === 'fullstack' && <Globe className="w-3.5 h-3.5 text-cyber-pink" />}
          <span className="uppercase font-bold tracking-wider">{project.category}</span>
        </div>
        <span>ID_CODE: #0{project.id}</span>
      </div>

      {/* Title & Description */}
      <div className="text-left flex-1">
        <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-base sm:text-lg tracking-tight mb-2 flex items-center gap-1.5">
          <Code2 className="w-5 h-5 text-cyber-cyan animate-pulse" />
          {project.title}
        </h3>

        {/* Animated pipelines and dataflows inside specific cards to make it extremely premium */}
        {project.id === 1 ? (
          <RAGPipelineAnimation />
        ) : project.id === 3 ? (
          <DataStreamAnimation />
        ) : (
          <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed line-clamp-4 mt-2">
            {project.description}
          </p>
        )}

        {(project.id === 1 || project.id === 3) && (
          <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed line-clamp-2 mt-2">
            {project.description}
          </p>
        )}
      </div>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-1.5 mt-2 mb-4 select-none">
        {project.tools.slice(0, 4).map((t) => (
          <span key={t} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 font-mono text-[8px] text-slate-700 dark:text-slate-300">
            {t}
          </span>
        ))}
      </div>

      {/* Project Diagnostics Stats & Action links */}
      <div className="flex items-center justify-between border-t border-slate-200 dark:border-white/5 pt-3.5">

        {/* Stats */}
        <div className="flex gap-3 font-mono text-[7px] text-slate-500 text-left">
          <div>
            <div className="text-slate-600 dark:text-slate-400 font-semibold">{project.stats.commits}</div>
            <div>COMMITS</div>
          </div>
          <div>
            <div className="text-green-500 font-semibold">{project.stats.health}</div>
            <div>HEALTH</div>
          </div>
          <div>
            <div className="text-cyber-cyan font-semibold">{project.stats.lines}</div>
            <div>LOC</div>
          </div>
        </div>

        {/* Links */}
        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              // Soft error beep since code repo is classified / closed
              try {
                const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
                const ctx = new AudioContextClass();
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.frequency.value = 220;
                gain.gain.setValueAtTime(0.015, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
                osc.start();
                osc.stop(ctx.currentTime + 0.15);
              } catch (err) { }
              alert("SYSTEM NOTICE: Source repository is secured under enterprise classification layers. Access requires verified credentials.");
            }}
            className="p-2 rounded bg-slate-100 dark:bg-white/5 hover:bg-red-500/15 border border-slate-300 dark:border-white/10 hover:border-red-500/40 text-slate-600 dark:text-slate-500 hover:text-red-400 transition-all flex items-center justify-center cursor-none"
            title="Read Source Code [CLASSIFIED]"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDiagnose();
            }}
            className="p-2 rounded bg-slate-100 dark:bg-white/5 hover:bg-cyber-cyan/15 border border-slate-300 dark:border-white/10 hover:border-cyber-cyan/40 text-slate-600 dark:text-slate-500 hover:text-cyber-cyan transition-all flex items-center justify-center cursor-none"
            title="Launch Holographic Diagnostics Console"
          >
            <ExternalLink className="w-3.5 h-3.5 animate-pulse" />
          </button>
        </div>

      </div>

    </div>
  );
};

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'backend' | 'ai' | 'fullstack'>('all');
  const [diagnosingProject, setDiagnosingProject] = useState<Project | null>(null);

  const filteredProjects = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 relative overflow-hidden select-none">

      {/* Background glowing burst */}
      <div className="absolute right-0 top-1/3 w-[300px] h-[300px] bg-cyber-pink/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">

          <div className="text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
              Projects<span className="text-cyber-pink"></span>
            </h2>
            <div className="h-[2px] w-24 bg-gradient-to-r from-cyber-cyan to-transparent mt-2 mx-auto md:mx-0"></div>
          </div>

          {/* Filtering buttons row */}
          <div className="flex flex-wrap items-center justify-center gap-2 select-none font-mono text-[9px] sm:text-xs">
            {(['all', 'backend', 'ai', 'fullstack'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg uppercase tracking-wider font-bold transition-all border cursor-none ${filter === cat
                    ? 'bg-cyber-cyan/15 border-cyber-cyan text-cyber-cyan glow-text-cyan shadow-[0_0_10px_rgba(0,245,212,0.15)]'
                    : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 hover:border-slate-400 dark:hover:border-slate-500'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Projects Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <TiltCard
                  project={project}
                  onDiagnose={() => setDiagnosingProject(project)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Holographic Diagnostic Console Modal Overlay */}
      <AnimatePresence>
        {diagnosingProject && (
          <HolographicDiagnosticsConsole
            project={diagnosingProject}
            onClose={() => setDiagnosingProject(null)}
          />
        )}
      </AnimatePresence>

    </section>
  );
};

export default Projects;
