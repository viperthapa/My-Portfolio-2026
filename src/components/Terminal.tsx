import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TermIcon, ShieldAlert, Cpu } from 'lucide-react';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success';
}

export const Terminal: React.FC = () => {
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: 'RAM-KUMAR-THAPA-CORP(R) CORE DECK V4.0.26', type: 'success' },
    { text: '--------------------------------------', type: 'output' },
    { text: 'SYSSTATUS: ONLINE', type: 'success' },
    { text: 'NEURAL LINK: SYNCED', type: 'success' },
    { text: 'AI CORE INTERFACES: CONNECTED', type: 'success' },
    { text: '--------------------------------------', type: 'output' },
    { text: "Welcome. Diagnostic node established. Type 'help' to fetch command protocols.", type: 'output' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isMatrixActive, setIsMatrixActive] = useState(false);
  
  const terminalEndRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Play a soft typewriter click sound procedurally
  const playClickSound = (pitch = 800, length = 0.015) => {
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
      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + length);
      osc.start();
      osc.stop(ctx.currentTime + length);
    } catch (e) {
      // AudioContext blocked or not supported
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand();
    } else {
      // Soft keystroke blip
      playClickSound(500 + Math.random() * 400, 0.01);
    }
  };

  const executeCommand = () => {
    const trimmedCmd = inputVal.trim().toLowerCase();
    if (!trimmedCmd) return;

    // Successful entry beep
    playClickSound(1000, 0.05);

    const newHistory = [...history, { text: `guest@ramthapa-deck:~$ ${inputVal}`, type: 'input' as const }];
    let responses: TerminalLine[] = [];

    switch (trimmedCmd) {
      case 'help':
        responses = [
          { text: 'Available diagnostic protocols:', type: 'success' },
          { text: '  about      - Display intelligence profile about Ram Kumar Thapa', type: 'output' },
          { text: '  skills     - Interrogate neural backend & frontend skill levels', type: 'output' },
          { text: '  projects   - Retrieve logs of deployed digital architectures', type: 'output' },
          { text: '  contact    - Establish handshake protocol / communications channels', type: 'output' },
          { text: '  matrix     - Toggle visual neural digital matrix simulator', type: 'output' },
          { text: '  clear      - Purge output display buffer', type: 'output' }
        ];
        break;
      case 'about':
        responses = [
          { text: 'CODENAME: RAM KUMAR THAPA', type: 'success' },
          { text: 'ROLE: Senior Full-Stack Engineer | AI Architect', type: 'output' },
          { text: 'BIO: Deploys highly secure, production-ready SaaS environments for international markets, specifically within US healthcare. Integrates semantic search RAG algorithms and dense embeddings.', type: 'output' },
          { text: 'MISSION: Architectural excellence with high reliability and secure handshakes.', type: 'output' }
        ];
        break;
      case 'skills':
        responses = [
          { text: 'SKILLS REGISTERED IN SYSTEM DECK:', type: 'success' },
          { text: '  Backend Development: Python, Django, Node.js, REST APIs, GraphQL, WebSockets', type: 'output' },
          { text: '  AI / Machine Learning: LangChain, OpenAI, LLM Fine-tuning, RAG Architectures, Pinecone', type: 'output' },
          { text: '  Databases & System: PostgreSQL, Redis, Docker, AWS Serverless, Nginx', type: 'output' },
          { text: '  Frontend Aesthetics: React.js, TypeScript, Next.js, Framer Motion, Tailwind, Three.js', type: 'output' }
        ];
        break;
      case 'projects':
        responses = [
          { text: 'DEPLOYED ARCHITECTURES LIST:', type: 'success' },
          { text: '  1. CallBreak RecordApp - Complete multi-tenant multiplayer match scoring app.', type: 'output' },
          { text: '  2. RAG AI Search Core - Smart neural semantic search pipeline using Pinecone.', type: 'output' },
          { text: '  3. IoT Real-Time Dashboard - WebSockets tracking 100+ connected active nodes.', type: 'output' },
          { text: 'Type "projects" section in standard view to access full blueprints and code repos.', type: 'output' }
        ];
        break;
      case 'contact':
        responses = [
          { text: 'INITIATING HANDSHAKE CHANNELS...', type: 'success' },
          { text: '  Email: thaparam78666@gmail.com (Verified)', type: 'output' },
          { text: '  Phone: +977 9861954985 (Verified)', type: 'output' },
          { text: '  GitHub: /viperthapa (Verified)', type: 'output' },
          { text: '  LinkedIn: /in/ram-thapa-ba2a16157 (Connected)', type: 'output' },
          { text: 'Feel free to submit the transmitter deck in the Contact Section!', type: 'success' }
        ];
        break;
      case 'matrix':
        setIsMatrixActive(prev => !prev);
        responses = [
          { text: `MATRIX MODE: ${!isMatrixActive ? 'ACTIVATED' : 'DEACTIVATED'}`, type: !isMatrixActive ? 'success' : 'error' },
          { text: !isMatrixActive ? 'Visual stream initiated. Let the digital grid consume your display.' : 'Returning to standard HUD terminal.', type: 'output' }
        ];
        break;
      case 'clear':
        setHistory([]);
        setInputVal('');
        return;
      default:
        responses = [
          { text: `COMMAND FAULT: "${trimmedCmd}" is unrecognized.`, type: 'error' },
          { text: "Enter 'help' to check the authorized list of core terminal functions.", type: 'output' }
        ];
        break;
    }

    setHistory([...newHistory, ...responses]);
    setInputVal('');
  };

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // Matrix Digital Rain effect
  useEffect(() => {
    if (!isMatrixActive || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 600;
      canvas.height = canvas.parentElement?.clientHeight || 300;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const characters = "01101001011101100100010010110110101010100110101011000110110";
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize) + 1;
    const drops: number[] = new Array(columns).fill(1);

    let animationFrameId: number;
    const draw = () => {
      ctx.fillStyle = 'rgba(2, 2, 8, 0.08)'; // Semi-transparent black background
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00f5d4'; // Cyan neon binary drop code
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = characters.charAt(Math.floor(Math.random() * characters.length));
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.985) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isMatrixActive]);

  return (
    <div className="relative bg-[var(--terminal-bg)] border border-cyber-cyan/20 rounded-xl overflow-hidden shadow-2xl flex flex-col h-[320px] font-mono text-xs md:text-sm transition-all duration-300">
      
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-300/40 dark:border-cyber-cyan/15 bg-slate-200/50 dark:bg-cyber-dark/80 select-none">
        <div className="flex items-center gap-2">
          <TermIcon className="w-4 h-4 text-cyan-600 dark:text-cyber-cyan animate-pulse" />
          <span className="text-slate-800 dark:text-white font-bold font-display text-xs tracking-wider">HOLOGRAPHIC COMPILER DECK</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/70 border border-red-500/90"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70 border border-yellow-500/90"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/70 border border-green-500/90"></span>
        </div>
      </div>

      {/* Terminal Display */}
      <div className="relative flex-1 p-4 overflow-y-auto flex flex-col gap-1.5 scrollbar-thin scrollbar-thumb-cyber-cyan/30 scrollbar-track-transparent">
        
        {/* Matrix Layer */}
        {isMatrixActive && (
          <canvas 
            ref={canvasRef} 
            className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none -z-10 bg-cyber-bg/90"
          />
        )}

        {/* Text lines */}
        <div className="flex flex-col gap-1 z-10">
          {history.map((line, idx) => {
            let colorClass = 'text-slate-700 dark:text-slate-300';
            if (line.type === 'input') colorClass = 'text-cyan-600 dark:text-cyber-cyan font-semibold';
            if (line.type === 'success') colorClass = 'text-green-600 dark:text-green-400 dark:glow-text-cyan font-bold';
            if (line.type === 'error') colorClass = 'text-red-600 dark:text-red-400 font-bold flex items-center gap-1';
            
            return (
              <div key={idx} className={`${colorClass} leading-relaxed break-all`}>
                {line.type === 'error' && <ShieldAlert className="w-3.5 h-3.5 inline mr-1 text-red-600 dark:text-red-400" />}
                {line.text}
              </div>
            );
          })}
          <div ref={terminalEndRef} />
        </div>
      </div>

      {/* Input Prompt bar */}
      <div className="flex items-center gap-2 px-4 py-2 border-t border-slate-300/40 dark:border-cyber-cyan/15 bg-slate-200/40 dark:bg-cyber-dark/60 z-10">
        <span className="text-cyan-600 dark:text-cyber-cyan select-none font-semibold">guest@ramthapa-deck:~$</span>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder='Type a command (e.g. "help", "about", "matrix")...'
          className="flex-1 bg-transparent text-slate-800 dark:text-white focus:outline-none placeholder-slate-400 dark:placeholder-slate-500 select-all font-mono font-normal caret-cyber-cyan"
        />
        <div className="flex items-center gap-1 text-[10px] text-cyan-600/60 dark:text-cyber-cyan/60 select-none border border-cyan-600/30 dark:border-cyber-cyan/30 rounded px-1.5 py-0.5 animate-pulse">
          <Cpu className="w-3 h-3" />
          <span>ACK</span>
        </div>
      </div>

    </div>
  );
};
export default Terminal;
