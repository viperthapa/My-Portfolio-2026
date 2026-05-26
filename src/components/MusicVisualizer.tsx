import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, SkipForward, Radio } from 'lucide-react';

interface Track {
  name: string;
  genre: string;
  tempo: number;
}

const TRACKS: Track[] = [
  { name: "Neon Horizon", genre: "Synthwave Arp", tempo: 110 },
  { name: "Deep Cyber Space", genre: "Analog Pad Drone", tempo: 75 },
  { name: "Terminal Rain", genre: "Procedural Lo-fi Ambient", tempo: 90 }
];

export const MusicVisualizer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.3);
  const [visualizerData, setVisualizerData] = useState<number[]>(new Array(40).fill(10));

  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const schedulerIntervalRef = useRef<number | null>(null);
  const nextNoteTimeRef = useRef<number>(0);
  const stepRef = useRef<number>(0);
  const animationFrameRef = useRef<number | null>(null);

  // Synth Nodes (for cleaning up)
  const activeNodesRef = useRef<AudioNode[]>([]);

  const currentTrack = TRACKS[currentTrackIndex];

  // Initialize Audio Context and Analyser
  const initAudio = () => {
    if (audioCtxRef.current) return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioContextClass();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(volume, ctx.currentTime);

    analyser.connect(masterGain);
    masterGain.connect(ctx.destination);

    audioCtxRef.current = ctx;
    analyserRef.current = analyser;
    masterGainRef.current = masterGain;
  };

  // Handle Volume Change
  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
    }
  }, [volume]);

  // Synthesis engine: Procedural sequencer
  const playNote = (pitch: number, duration: number, time: number, type: 'pad' | 'arp' | 'bass' = 'arp') => {
    if (!audioCtxRef.current || !analyserRef.current) return;
    const ctx = audioCtxRef.current;
    
    // Create nodes
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gainNode = ctx.createGain();

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(analyserRef.current);

    // Styling oscillator voice based on current track/mode
    if (type === 'pad') {
      osc.type = 'triangle';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, time);
      filter.frequency.exponentialRampToValueAtTime(1000, time + duration * 0.5);
      filter.Q.setValueAtTime(4, time);

      gainNode.gain.setValueAtTime(0, time);
      gainNode.gain.linearRampToValueAtTime(0.18, time + duration * 0.4);
      gainNode.gain.exponentialRampToValueAtTime(0.001, time + duration);
    } else if (type === 'bass') {
      osc.type = 'sawtooth';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(80, time);
      filter.frequency.exponentialRampToValueAtTime(180, time + duration * 0.2);

      gainNode.gain.setValueAtTime(0, time);
      gainNode.gain.linearRampToValueAtTime(0.35, time + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.001, time + duration);
    } else {
      // Arp / Pluck synth
      osc.type = 'sawtooth';
      
      // Delay effect for spacey vibe
      const delay = ctx.createDelay();
      const delayGain = ctx.createGain();
      delay.delayTime.value = 0.25;
      delayGain.gain.value = 0.25;
      
      osc.connect(delay);
      delay.connect(delayGain);
      delayGain.connect(gainNode);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(200, time);
      filter.frequency.exponentialRampToValueAtTime(1200, time + 0.05);
      filter.Q.setValueAtTime(5, time);

      gainNode.gain.setValueAtTime(0, time);
      gainNode.gain.linearRampToValueAtTime(0.2, time + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, time + duration);
    }

    osc.frequency.setValueAtTime(pitch, time);
    
    osc.start(time);
    osc.stop(time + duration);

    // Track active nodes to prevent garbage collect issues
    activeNodesRef.current.push(osc, filter, gainNode);
  };

  // Procedural arpeggiator / step sequences based on track index
  const scheduleNextNote = () => {
    if (!audioCtxRef.current) return;
    const time = nextNoteTimeRef.current;
    const tempo = currentTrack.tempo;
    const stepDuration = 60 / tempo / 2; // 8th note steps

    // Simple scale patterns (D Minor Pentatonic / Phrygian)
    // D3, F3, G3, A3, C4, D4, F4, G4, A4, C5
    const pentatonic = [146.83, 174.61, 196.00, 220.00, 261.63, 293.66, 349.23, 392.00, 440.00, 523.25];

    // Chords progress: Dm -> Bb -> F -> C
    const rootNotes = [146.83, 116.54, 174.61, 130.81]; // D3, Bb2, F3, C3
    const chordIndex = Math.floor(stepRef.current / 16) % 4;
    const root = rootNotes[chordIndex];

    if (currentTrackIndex === 0) {
      // Track 1: "Neon Horizon" - Pulsing fast arpeggios
      // 8-step arpeggio pattern
      const arpPatterns = [0, 4, 2, 6, 3, 7, 5, 8];
      const patternStep = stepRef.current % 8;
      const scaleDegree = arpPatterns[patternStep];
      // Transpose based on chord
      const notePitch = pentatonic[scaleDegree] * (root / pentatonic[0]);
      
      // Play high pluck notes
      playNote(notePitch, stepDuration * 1.5, time, 'arp');

      // Play soft steady bass on step 0, 4, 8, 12
      if (stepRef.current % 4 === 0) {
        playNote(root / 2, stepDuration * 3.5, time, 'bass');
      }
    } else if (currentTrackIndex === 1) {
      // Track 2: "Deep Cyber Space" - Warm slow drones
      // Soft long chord pads
      if (stepRef.current % 8 === 0) {
        const rootFreq = root;
        playNote(rootFreq, stepDuration * 7.5, time, 'pad');
        playNote(rootFreq * 1.5, stepDuration * 7.5, time, 'pad'); // Fifth
        playNote(rootFreq * 2.0, stepDuration * 7.5, time, 'pad'); // Octave
      }
    } else {
      // Track 3: "Terminal Rain" - Procedural melodies and soft ambient blips
      // Melodies play randomly or on key steps
      const melodySteps = [0, 3, 5, 8, 10, 13];
      if (melodySteps.includes(stepRef.current % 16)) {
        const randomDegree = Math.floor(Math.random() * 5) + 3;
        const notePitch = pentatonic[randomDegree] * (root / pentatonic[0]);
        playNote(notePitch, stepDuration * 3.0, time, 'pad');
      }
      if (stepRef.current % 8 === 0) {
        playNote(root / 2, stepDuration * 7.0, time, 'bass');
      }
    }

    // Move to next step
    nextNoteTimeRef.current += stepDuration;
    stepRef.current++;
  };

  // Audio Sequencer Scheduler Loop
  const runScheduler = () => {
    if (!audioCtxRef.current) return;
    
    // Look ahead 100ms
    const lookAheadTime = 0.1;
    while (nextNoteTimeRef.current < audioCtxRef.current.currentTime + lookAheadTime) {
      scheduleNextNote();
    }
  };

  // Toggle Music Playback
  const togglePlay = async () => {
    initAudio();
    if (!audioCtxRef.current) return;

    if (isPlaying) {
      // Stop sequencer
      if (schedulerIntervalRef.current) {
        clearInterval(schedulerIntervalRef.current);
        schedulerIntervalRef.current = null;
      }
      setIsPlaying(false);
    } else {
      // Start/Resume AudioContext
      if (audioCtxRef.current.state === 'suspended') {
        await audioCtxRef.current.resume();
      }
      
      nextNoteTimeRef.current = audioCtxRef.current.currentTime + 0.05;
      stepRef.current = 0;
      
      // Call scheduler every 50ms
      schedulerIntervalRef.current = window.setInterval(runScheduler, 50);
      setIsPlaying(true);
    }
  };

  // Next Track
  const nextTrack = () => {
    const wasPlaying = isPlaying;
    
    // If playing, stop scheduler temporarily
    if (schedulerIntervalRef.current) {
      clearInterval(schedulerIntervalRef.current);
      schedulerIntervalRef.current = null;
    }
    
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    stepRef.current = 0;

    if (wasPlaying && audioCtxRef.current) {
      nextNoteTimeRef.current = audioCtxRef.current.currentTime + 0.05;
      schedulerIntervalRef.current = window.setInterval(runScheduler, 50);
    }
  };

  // Real-time Analyser Visualizer Animation
  const animateVisualizer = () => {
    if (analyserRef.current && isPlaying) {
      const array = new Uint8Array(analyserRef.current.frequencyBinCount);
      analyserRef.current.getByteFrequencyData(array);
      
      // Downsample to 40 visualizer bars
      const processedData: number[] = [];
      const step = Math.floor(array.length / 40) || 1;
      for (let i = 0; i < 40; i++) {
        const val = array[i * step] || 0;
        // Normalize val from 0-255 to dynamic height (range 4 to 36)
        const height = 4 + (val / 255) * 32;
        processedData.push(height);
      }
      setVisualizerData(processedData);
    } else {
      // Drifting idle wave if not playing
      const time = Date.now() * 0.003;
      const idleData = visualizerData.map((_, index) => {
        const sine = Math.sin(time + index * 0.3) * Math.cos(time * 0.5 + index * 0.1);
        return 8 + Math.abs(sine) * 12;
      });
      setVisualizerData(idleData);
    }
    
    animationFrameRef.current = requestAnimationFrame(animateVisualizer);
  };

  // Start Animation Loop on Mount
  useEffect(() => {
    animationFrameRef.current = requestAnimationFrame(animateVisualizer);
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying]);

  // Clean up interval on unmount
  useEffect(() => {
    return () => {
      if (schedulerIntervalRef.current) {
        clearInterval(schedulerIntervalRef.current);
      }
    };
  }, []);

  return (
    <div className="glass-card relative flex flex-col md:flex-row items-center gap-4 p-4 rounded-xl max-w-xl w-full transition-all duration-300 hover:border-cyber-purple/50">
      
      {/* Background Neon Glow spot */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-cyber-purple to-cyber-cyan rounded-xl opacity-20 blur-lg -z-10 group-hover:opacity-35 transition-all duration-300"></div>
      
      {/* Left controls */}
      <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-lg ${isPlaying ? 'bg-cyber-purple/25 animate-pulse text-cyber-cyan' : 'bg-slate-100 dark:bg-white/5 text-slate-400'}`}>
            <Radio className="w-5 h-5" />
          </div>
          <div className="text-left select-none">
            <div className="text-xs text-cyber-cyan font-mono tracking-widest uppercase">Procedural Audio</div>
            <div className="text-sm font-semibold text-slate-800 dark:text-white font-display truncate max-w-[130px]">{currentTrack.name}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Play/Pause Button */}
          <button 
            onClick={togglePlay}
            className="p-2.5 rounded-full bg-cyber-purple hover:bg-cyber-purple/80 text-white shadow-md hover:scale-105 active:scale-95 transition-all"
            title={isPlaying ? "Pause Session" : "Synthesize Ambient Soundtrack"}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white translate-x-[1px]" />}
          </button>
          
          {/* Skip Track Button */}
          <button 
            onClick={nextTrack}
            className="p-2.5 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:scale-105 active:scale-95 transition-all"
            title="Next Track Preset"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Middle: Live Real-time Visualizer Waves */}
      <div className="flex-1 flex items-end justify-between h-12 px-2 gap-[2px] w-full select-none">
        {visualizerData.map((height, i) => {
          // Dynamic color gradient for columns
          const isPurple = i < 15;
          const isCyan = i >= 15 && i < 30;
          const bgClass = isPurple 
            ? 'bg-cyber-purple hover:bg-cyber-purple/80' 
            : isCyan 
              ? 'bg-cyber-cyan hover:bg-cyber-cyan/80' 
              : 'bg-cyber-pink hover:bg-cyber-pink/80';
          
          return (
            <div
              key={i}
              className={`w-[3px] rounded-full transition-all duration-75 ${bgClass}`}
              style={{
                height: `${height}px`,
                boxShadow: isPurple 
                  ? '0 0 4px rgba(157, 78, 221, 0.4)' 
                  : isCyan 
                    ? '0 0 4px rgba(0, 245, 212, 0.4)' 
                    : '0 0 4px rgba(247, 37, 133, 0.4)'
              }}
            />
          );
        })}
      </div>

      {/* Right: Sound Slider controls */}
      <div className="flex items-center gap-2 w-full md:w-auto md:max-w-[120px] shrink-0 border-t md:border-t-0 md:border-l border-slate-200 dark:border-white/10 pt-3 md:pt-0 md:pl-3">
        <Volume2 className="w-4 h-4 text-slate-400 shrink-0" />
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.05"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="w-full h-1 bg-slate-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyber-cyan hover:bg-slate-300 dark:hover:bg-white/20 transition-all outline-none"
          title="Synthesizer Gain Level"
        />
      </div>

    </div>
  );
};
export default MusicVisualizer;
