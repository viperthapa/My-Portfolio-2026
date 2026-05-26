import React, { useState } from 'react';
import { Send, Mail, Phone, Terminal as TermIcon, ShieldAlert } from 'lucide-react';

interface LogLine {
  text: string;
  type: 'info' | 'success' | 'warn';
}

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitLogs, setSubmitLogs] = useState<LogLine[]>([]);
  const [progressVal, setProgressVal] = useState(0);

  // Play audio blips procedurally
  const playSoundEffect = (freq: number, duration: number) => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      if (ctx.state === 'suspended') return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {}
  };

  const handleKeyPress = () => {
    playSoundEffect(600 + Math.random() * 200, 0.015);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    setSubmitLogs([]);
    setProgressVal(0);
    playSoundEffect(800, 0.08);

    // Sequence of high-tech simulated compilation logs
    const logsSequence: { delay: number; text: string; type: 'info' | 'success' | 'warn' }[] = [
      { delay: 200, text: "HANDSHAKE: Initiating secure communications link...", type: 'info' },
      { delay: 600, text: "CONNECT: Establishing tunnel to Ram Kumar Thapa REST Node...", type: 'info' },
      { delay: 1000, text: "CONNECT_SUCCESS: Socket pipeline verified on port 443.", type: 'success' },
      { delay: 1400, text: "ENCRYPT: Loading AES-256 neural transmitter payload...", type: 'info' },
      { delay: 1800, text: `PACKET: Compiling encrypted string data... Size: ${message.length} bytes`, type: 'info' },
      { delay: 2200, text: "COMPILATION_COMPLETE: Secure packet ready for routing.", type: 'success' },
      { delay: 2500, text: "ROUTE: Transmitting telemetry logs... Please stand by.", type: 'warn' }
    ];

    logsSequence.forEach((item) => {
      setTimeout(() => {
        playSoundEffect(700 + Math.random() * 300, 0.02);
        setSubmitLogs(prev => [...prev, { text: item.text, type: item.type }]);
      }, item.delay);
    });

    // Simulate progress bar increment
    let progressTimer = setInterval(() => {
      setProgressVal((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          return 100;
        }
        return prev + 5;
      });
    }, 150);

    // Final Transmission ACK
    setTimeout(() => {
      playSoundEffect(1100, 0.15);
      setSubmitLogs(prev => [
        ...prev, 
        { text: "TRANSMISSION_SUCCESS: Message package synced successfully to Ram Kumar Thapa AI compiler database!", type: 'success' },
        { text: "ACK: [HANDSHAKE_COMPLETED_RESOLVED]", type: 'success' }
      ]);
      
      // Clear inputs
      setName('');
      setEmail('');
      setMessage('');
    }, 3200);
  };

  const closeCompilerOverlay = () => {
    playSoundEffect(400, 0.08);
    setIsSubmitting(false);
    setSubmitLogs([]);
    setProgressVal(0);
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden select-none">
      
      {/* Background glowing particles */}
      <div className="absolute left-0 bottom-0 w-[300px] h-[300px] bg-cyber-pink/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Get In Touch<span className="text-cyber-pink">.</span>
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-cyber-cyan to-transparent mt-2"></div>
        </div>

        {/* Contact Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Social nodes */}
          <div className="lg:col-span-5 text-left flex flex-col justify-center h-full">
            <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-lg tracking-tight mb-4 select-none">
              Establish Connections
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 font-sans leading-relaxed mb-8 select-none">
              Ready to collaborate on complex backend systems, automated agent architectures, or custom fullstack frameworks? Initiate a secure query using the transmitter form, or connect directly through verified nodes:
            </p>

            {/* Social Matrix Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 select-none">
              
              <a
                href="https://github.com/viperthapa"
                target="_blank"
                rel="noreferrer"
                onClick={() => playSoundEffect(650, 0.05)}
                className="glass-card p-4 rounded-xl flex items-center gap-3.5 hover:border-cyber-cyan/45 group transition-all"
              >
                <div className="p-2.5 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/35 text-cyber-cyan group-hover:scale-105 transition-transform flex items-center justify-center">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </div>
                <div>
                  <div className="text-slate-800 dark:text-white font-bold font-display text-sm tracking-tight">GitHub</div>
                  <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">/viperthapa</div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/ram-thapa-ba2a16157/"
                target="_blank"
                rel="noreferrer"
                onClick={() => playSoundEffect(750, 0.05)}
                className="glass-card p-4 rounded-xl flex items-center gap-3.5 hover:border-cyber-purple/45 group transition-all"
              >
                <div className="p-2.5 rounded-lg bg-cyber-purple/10 border border-cyber-purple/35 text-cyber-purple group-hover:scale-105 transition-transform flex items-center justify-center">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </div>
                <div className="truncate w-full">
                  <div className="text-slate-800 dark:text-white font-bold font-display text-sm tracking-tight">LinkedIn</div>
                  <div className="text-[8px] font-mono text-slate-500 uppercase tracking-widest truncate">/in/ram-thapa-ba2a16157</div>
                </div>
              </a>

              <a
                href="mailto:thaparam78666@gmail.com"
                onClick={() => playSoundEffect(850, 0.05)}
                className="glass-card p-4 rounded-xl flex items-center gap-3.5 hover:border-cyber-pink/45 group transition-all"
              >
                <div className="p-2.5 rounded-lg bg-cyber-pink/10 border border-cyber-pink/35 text-cyber-pink group-hover:scale-105 transition-transform flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="truncate w-full">
                  <div className="text-slate-800 dark:text-white font-bold font-display text-sm tracking-tight">Email</div>
                  <div className="text-[8px] font-mono text-slate-500 uppercase tracking-widest truncate">thaparam78666@gmail.com</div>
                </div>
              </a>

              <a
                href="tel:9861954985"
                onClick={() => playSoundEffect(900, 0.05)}
                className="glass-card p-4 rounded-xl flex items-center gap-3.5 hover:border-cyber-blue/45 group transition-all"
              >
                <div className="p-2.5 rounded-lg bg-cyber-blue/10 border border-cyber-blue/35 text-cyber-blue group-hover:scale-105 transition-transform flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-slate-800 dark:text-white font-bold font-display text-sm tracking-tight">Phone</div>
                  <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">+977 9861954985</div>
                </div>
              </a>

            </div>
          </div>

          {/* Right Column: High-tech Input Form */}
          <div className="lg:col-span-7 relative">
            
            <form onSubmit={handleSubmit} className="glass-card p-6 rounded-2xl text-left relative">
              
              {/* Form decor lines */}
              <div className="absolute top-2 right-2 text-[7px] font-mono text-slate-500 select-none">TRANSMITTER_M_01</div>
              
              <div className="space-y-4 select-text">
                <div>
                  <label className="block font-mono text-[9px] text-cyber-cyan tracking-wider uppercase mb-1.5 select-none">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Enter your name..."
                    className="w-full bg-white/70 dark:bg-black/45 border border-slate-200 dark:border-white/10 focus:border-cyber-cyan/50 focus:outline-none rounded-lg px-4 py-2.5 text-xs text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 font-mono transition-all"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[9px] text-cyber-purple tracking-wider uppercase mb-1.5 select-none">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Enter your email address..."
                    className="w-full bg-white/70 dark:bg-black/45 border border-slate-200 dark:border-white/10 focus:border-cyber-purple/50 focus:outline-none rounded-lg px-4 py-2.5 text-xs text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 font-mono transition-all"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[9px] text-cyber-pink tracking-wider uppercase mb-1.5 select-none">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Compile your inquiry packet details here..."
                    className="w-full bg-white/70 dark:bg-black/45 border border-slate-200 dark:border-white/10 focus:border-cyber-pink/50 focus:outline-none rounded-lg px-4 py-2.5 text-xs text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 font-mono resize-none transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 mt-2 rounded-lg bg-cyber-pink hover:bg-cyber-pink/85 text-white font-mono text-xs tracking-widest font-bold transition-all duration-300 transform active:scale-95 shadow-[0_0_15px_rgba(247,37,133,0.5)] border border-cyber-pink/45 flex items-center justify-center gap-2 select-none"
                >
                  <Send className="w-4 h-4 text-white" />
                  <span>Send</span>
                </button>
              </div>

            </form>

            {/* Immersive Holographic Diagnostic Transmission Terminal Overlay */}
            {isSubmitting && (
              <div className="absolute inset-0 bg-cyber-bg/95 border border-cyber-cyan/45 rounded-2xl p-6 flex flex-col justify-between font-mono text-xs md:text-sm shadow-2xl z-20 overflow-hidden select-none">
                
                {/* Header */}
                <div className="flex items-center justify-between border-b border-cyber-cyan/15 pb-2">
                  <div className="flex items-center gap-2 text-cyber-cyan">
                    <TermIcon className="w-4 h-4 text-cyber-cyan animate-pulse" />
                    <span className="font-bold text-[10px] sm:text-xs">SECURE TRANSMISSION ENCODER</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/70"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/70 animate-ping"></span>
                  </div>
                </div>

                {/* Progress display */}
                <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-1.5 text-left scrollbar-none">
                  {submitLogs.map((log, idx) => {
                    let col = "text-slate-400";
                    if (log.type === 'success') col = "text-green-400 font-bold glow-text-cyan";
                    if (log.type === 'warn') col = "text-amber-400 font-semibold animate-pulse";
                    
                    return (
                      <div key={idx} className={col}>
                        {log.type === 'warn' && <ShieldAlert className="w-3.5 h-3.5 inline mr-1 text-amber-400" />}
                        {log.text}
                      </div>
                    );
                  })}
                </div>

                {/* Bottom diagnostics progress tracker */}
                <div className="border-t border-cyber-cyan/15 pt-3 flex flex-col gap-2">
                  <div className="flex justify-between text-[8px] text-slate-500">
                    <span>UPLOADING: {progressVal}%</span>
                    <span>ACK: {progressVal === 100 ? 'SUCCESS' : 'TRANSMITTING'}</span>
                  </div>
                  {/* Progress bar line */}
                  <div className="w-full bg-white/5 h-2 rounded border border-white/10 p-[1px] relative">
                    <div 
                      className="bg-cyber-cyan h-full rounded transition-all shadow-[0_0_8px_#00f5d4] duration-150"
                      style={{ width: `${progressVal}%` }}
                    />
                  </div>
                  
                  {/* Close dialogue button on completion */}
                  {progressVal === 100 && (
                    <button
                      onClick={closeCompilerOverlay}
                      className="mt-2 w-full py-1.5 rounded border border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan/10 text-[10px] uppercase font-bold tracking-widest transition-all"
                    >
                      Return to Transmitter Deck
                    </button>
                  )}
                </div>

              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
export default Contact;
