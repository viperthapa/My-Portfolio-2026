import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareCode, X, Send, Bot, Shield, Terminal as TermIcon } from 'lucide-react';

interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

const PRESETS = [
  { label: "🤖 Who is Ram Kumar?", text: "Who is Ram Kumar Thapa?" },
  { label: "⚡ Core Tech Stack?", text: "What is your core tech stack?" },
  { label: "💼 Hire Ram Kumar?", text: "Why should I hire you as a backend/AI engineer?" },
  { label: "🚀 Deployed Projects?", text: "Tell me about your best projects." },
  { label: "💡 Tell a developer joke", text: "Do you have a good developer joke?" }
];

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'bot',
      text: "Connection established. I am Ram Kumar Thapa's AI Agent. How may I assist your engineering inquiry today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Play a soft bubble blip sound procedurally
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
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Audio context blocked
    }
  };

  const toggleChat = () => {
    playSoundEffect(isOpen ? 400 : 700, 0.1);
    setIsOpen(!isOpen);
  };

  const getBotResponse = (query: string): string => {
    const q = query.toLowerCase();

    if (q.includes('who') || q.includes('profile')) {
      return "Ram Kumar Thapa is a Full Stack Developer & AI Engineer. He specializes in designing robust Django backend architectures, fine-tuning large language models, setting up search embeddings, and building responsive reactive UIs.";
    }
    if (q.includes('stack') || q.includes('technology') || q.includes('skills')) {
      return "His primary workspace stack is: Python / Django, Node.js, AWS Serverless, Docker, PostgreSQL, React.js, and TypeScript. He is also proficient in vector search databases (Pinecone, ChromaDB) and LangChain orchestrations!";
    }
    if (q.includes('hire') || q.includes('why') || q.includes('backend')) {
      return "You should hire Ram Kumar because he bridges the gap between high-performance systems engineering and modern AI development. He builds systems that don't just work, but scale with millisecond latencies, neat API docs, and cinematic visual styling.";
    }
    if (q.includes('project') || q.includes('blueprint')) {
      return "His flagship architectures include the CallBreak RecordApp (a highly active gaming log ecosystem), custom RAG Pipelines that index semantic knowledge, and real-time WebSocket monitors tracking 100+ simulated nodes. Scroll to the Projects section to inspect details!";
    }
    if (q.includes('joke') || q.includes('laugh')) {
      const jokes = [
        "Why do programmers wear glasses? Because they can't C#.",
        "There are 10 types of people in the world: those who understand binary, and those who don't.",
        "How many programmers does it take to change a light bulb? None, it's a hardware problem.",
        "A SQL query walks into a bar, walks up to two tables and asks, 'Can I join you?'"
      ];
      return jokes[Math.floor(Math.random() * jokes.length)];
    }
    if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
      return "Greetings! Handshake sequence completed. I am active. Ask me about Ram Kumar's portfolio, stack, or projects!";
    }

    return "Message encrypted and processed, but my neural subroutines recommend checking the standard portfolio modules. Try asking: 'Who is Ram Kumar?', 'What is your core tech stack?', or 'Tell a developer joke'!";
  };

  const sendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    playSoundEffect(600, 0.05);

    const userMsg: ChatMessage = {
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate bot typing delay
    setTimeout(() => {
      playSoundEffect(800, 0.08);
      const botMsg: ChatMessage = {
        sender: 'bot',
        text: getBotResponse(textToSend),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    }, 600);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      
      {/* Floating Chat Trigger Orb */}
      <motion.button
        onClick={toggleChat}
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className={`w-14 h-14 rounded-full flex items-center justify-between justify-center text-white shadow-2xl relative transition-all duration-300 ${
          isOpen ? 'bg-cyber-pink hover:bg-cyber-pink/80 glow-border-cyan' : 'bg-cyber-purple hover:bg-cyber-purple/80 glow-border-purple'
        }`}
        title="AI Hologram Assistant"
      >
        <span className="absolute -inset-1 rounded-full bg-inherit opacity-30 blur-md animate-ping"></span>
        {isOpen ? <X className="w-6 h-6 m-auto" /> : <MessageSquareCode className="w-6 h-6 m-auto" />}
      </motion.button>

      {/* Glass Chat Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute bottom-20 right-0 w-[350px] sm:w-[380px] h-[500px] glass-card border border-cyber-purple/35 rounded-2xl flex flex-col overflow-hidden shadow-2xl select-text"
          >
            
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-100 dark:bg-cyber-dark/80 border-b border-slate-200 dark:border-cyber-purple/20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-cyber-purple/25 flex items-center justify-center border border-cyber-purple/55 text-cyber-cyan animate-pulse">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="text-left select-none">
                  <div className="text-xs font-semibold text-slate-800 dark:text-white font-display">RAM_KUMAR_THAPA_AI_AGENT</div>
                  <div className="text-[10px] text-green-400 font-mono flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></span>
                    <span>ONLINE</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 select-none border border-cyber-purple/30 rounded px-1.5 py-0.5 text-[10px] text-cyber-purple font-mono">
                <Shield className="w-3.5 h-3.5" />
                <span>SEC_LINK</span>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 scrollbar-thin scrollbar-thumb-cyber-purple/30 scrollbar-track-transparent">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs md:text-sm shadow-md leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-cyber-purple text-white rounded-br-none border border-cyber-purple/50' 
                      : 'bg-slate-100 dark:bg-cyber-dark/65 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 rounded-bl-none'
                  }`}>
                    {msg.sender === 'bot' && (
                      <div className="text-[10px] text-cyber-cyan font-mono select-none font-bold mb-1 flex items-center gap-1">
                        <TermIcon className="w-3 h-3" />
                        <span>AGENT_RESP</span>
                      </div>
                    )}
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                    <div className="text-[9px] text-slate-500 text-right mt-1 font-mono select-none">
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Prompt Chips Suggestions */}
            <div className="px-3 py-2 border-t border-slate-200 dark:border-white/5 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none select-none">
              {PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => sendMessage(p.text)}
                  className="px-3 py-1.5 rounded-full glass-card border-cyber-purple/20 hover:border-cyber-cyan/45 text-[10px] text-slate-700 dark:text-slate-300 hover:text-cyber-purple dark:hover:text-white font-mono transition-all duration-300 scale-95 hover:scale-100"
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Input Field Form */}
            <form 
              onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
              className="flex items-center gap-2 p-3 border-t border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-cyber-dark/45"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Submit query to neural link..."
                className="flex-1 bg-white/70 dark:bg-transparent text-xs text-slate-800 dark:text-white focus:outline-none placeholder-slate-400 dark:placeholder-slate-500 font-mono font-normal caret-cyber-cyan border border-slate-200 dark:border-white/5 focus:border-cyber-purple/45 rounded-lg px-3 py-2 transition-all"
              />
              <button
                type="submit"
                className="p-2 rounded-lg bg-cyber-purple hover:bg-cyber-purple/80 text-white shadow-md hover:scale-105 active:scale-95 transition-all"
                title="Transmit Query"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
export default Chatbot;
