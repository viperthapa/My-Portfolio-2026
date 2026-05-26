import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { Cpu, Server, Terminal as TermIcon, Network } from 'lucide-react';

// Floating Wrapper component
const FloatGroup: React.FC<{ children: React.ReactNode; speed?: number; floatRange?: number }> = ({ 
  children, 
  speed = 1, 
  floatRange = 0.1 
}) => {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime() * speed;
    ref.current.position.y = Math.sin(t) * floatRange;
  });
  return <group ref={ref}>{children}</group>;
};

// 1000+ Floating Star Particles
const StarParticles: React.FC = () => {
  const ref = useRef<THREE.Points>(null);
  const [positions] = useState(() => {
    const arr = new Float32Array(800 * 3);
    for (let i = 0; i < arr.length; i += 3) {
      arr[i] = (Math.random() - 0.5) * 15;
      arr[i + 1] = (Math.random() - 0.5) * 15;
      arr[i + 2] = (Math.random() - 0.5) * 15;
    }
    return arr;
  });

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.02;
    ref.current.rotation.x = state.pointer.y * 0.05;
    ref.current.rotation.z = state.pointer.x * 0.05;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00f5d4"
        size={0.035}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
};

// Holographic AI Assistant Orb
const AIOrb: React.FC = () => {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.x = t * 0.5;
      outerRef.current.rotation.y = t * 0.8;
      const s = 1.0 + Math.sin(t * 3.0) * 0.06;
      outerRef.current.scale.set(s, s, s);
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 1.2;
    }
    if (lightRef.current) {
      lightRef.current.intensity = 1.5 + Math.sin(t * 5.0) * 0.5;
    }
  });

  return (
    <group position={[2.2, 0.4, 0]}>
      {/* Dynamic point light glowing inside */}
      <pointLight ref={lightRef} color="#f72585" intensity={2} distance={3} />
      
      {/* Outer pulsing wireframe */}
      <mesh ref={outerRef}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial color="#f72585" wireframe transparent opacity={0.4} />
      </mesh>
      
      {/* Inner glowing core */}
      <mesh ref={innerRef}>
        <sphereGeometry args={[0.15, 12, 12]} />
        <meshStandardMaterial 
          color="#00f5d4" 
          emissive="#00f5d4" 
          emissiveIntensity={1.2} 
          roughness={0.1}
        />
      </mesh>
      
      {/* Outer energy shell ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.015, 8, 32]} />
        <meshBasicMaterial color="#9d4edd" transparent opacity={0.6} />
      </mesh>
    </group>
  );
};

// Interactive Ultrawide Screen inside 3D space using Drei Html transform
const UltrawideMonitor: React.FC = () => {
  return (
    <group position={[0, 0.3, -0.4]}>
      {/* The physical monitor bezel/casing */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3.2, 1.2, 0.08]} />
        <meshStandardMaterial color="#0b0a1f" roughness={0.7} metalness={0.5} />
      </mesh>

      {/* Screen Neon glowing back border */}
      <mesh position={[0, 0, -0.01]}>
        <boxGeometry args={[3.25, 1.25, 0.05]} />
        <meshBasicMaterial color="#9d4edd" transparent opacity={0.3} />
      </mesh>

      {/* The actual interactive screen panel display */}
      <Html
        transform
        distanceFactor={1.2}
        position={[0, 0, 0.045]}
        className="w-[850px] h-[320px] bg-cyber-dark/95 border border-cyber-cyan/35 select-none rounded overflow-hidden shadow-inner flex flex-col font-mono text-[9px] relative scanline"
      >
        {/* Editor Title Bar */}
        <div className="flex items-center justify-between px-3 py-1.5 bg-black/60 border-b border-cyber-cyan/20 select-none">
          <div className="flex items-center gap-2">
            <Cpu className="w-3 h-3 text-cyber-cyan" />
            <span className="text-white/80 font-bold text-[9px]">django_neural_compiler.py - VS_CODE v4.0</span>
          </div>
          <div className="flex gap-1">
            <span className="w-2 h-2 rounded-full bg-red-500/50"></span>
            <span className="w-2 h-2 rounded-full bg-yellow-500/50"></span>
            <span className="w-2 h-2 rounded-full bg-green-500/50"></span>
          </div>
        </div>

        {/* Editor Code Layout */}
        <div className="flex-1 flex overflow-hidden">
          {/* File sidebar */}
          <div className="w-[120px] bg-black/40 border-r border-cyber-cyan/15 p-2 flex flex-col gap-1 text-[8px] text-slate-500">
            <div className="text-[7px] font-bold text-cyber-purple tracking-widest mb-1">WORKSPACE</div>
            <div className="text-cyber-cyan truncate font-semibold">⚡ neural_core/</div>
            <div className="pl-2 text-slate-400">└─ main.py</div>
            <div className="pl-2 text-cyber-cyan font-bold">└─ compiler.py</div>
            <div className="pl-2 text-slate-400">└─ models.py</div>
            <div className="text-slate-500 mt-2 truncate font-semibold">📁 django_app/</div>
            <div className="pl-2 text-slate-400">└─ settings.py</div>
            <div className="pl-2 text-slate-400">└─ urls.py</div>
          </div>
          
          {/* Main code display */}
          <div className="flex-1 p-3 overflow-y-auto flex flex-col leading-relaxed text-slate-300 text-left bg-[#020208]/90 font-mono">
            <div className="text-slate-500 font-normal select-none"># Quantum Deep Neural Compiler Pipeline</div>
            <div><span className="text-purple-400">import</span> django.db <span className="text-purple-400">as</span> db</div>
            <div><span className="text-purple-400">from</span> langchain.chains <span className="text-purple-400">import</span> LLMChain</div>
            <div><span className="text-purple-400">from</span> sentence_transformers <span className="text-purple-400">import</span> Embedder</div>
            <div className="text-slate-500 mt-1 select-none"># Establish system diagnostics database socket</div>
            <div><span className="text-blue-400">class</span> <span className="text-green-400">NeuralAgentCompiler</span>(db.models.Model):</div>
            <div className="pl-4">endpoint_node = db.CharField(max_length=<span className="text-amber-400">255</span>, default=<span className="text-emerald-400">"AI_NODE_1"</span>)</div>
            <div className="pl-4">quantum_sync = db.BooleanField(default=<span className="text-purple-400">True</span>)</div>
            <div className="pl-4">sync_frequency = db.FloatField(default=<span className="text-amber-400">99.87</span>)</div>
            <div className="pl-4">embeddings = db.BinaryField()</div>
            <div className="text-slate-500 mt-1 select-none"># Core fine-tune compile callback</div>
            <div className="pl-4"><span className="text-blue-400">def</span> <span className="text-yellow-400">execute_fine_tune</span>(self, dataset):</div>
            <div className="pl-8">model = Embedder.load(<span className="text-emerald-400">"vector-db-sync"</span>)</div>
            <div className="pl-8">result = model.train(dataset, epochs=<span className="text-amber-400">12</span>, lr=<span className="text-amber-400">1e-5</span>)</div>
            <div className="pl-8 text-green-400">print(f"SYNC: OK - Loss: {"{result.loss:.4f}"} | Nodes: {"{self.endpoint_node}"}")</div>
            <div className="pl-8"><span className="text-purple-400">return</span> result.embeddings</div>
            <div className="mt-2 text-cyan-400 animate-pulse font-bold select-none">&gt; [SYNC_ACTIVE] Connecting WebSocket to Ram Kumar Thapa Server...</div>
          </div>
        </div>

        {/* Footer status bar */}
        <div className="px-3 py-1 bg-cyber-purple/20 border-t border-cyber-cyan/15 flex items-center justify-between text-[7px] text-slate-400">
          <div className="flex gap-3">
            <span className="text-cyber-cyan font-bold">● Neural Sync: 99.87%</span>
            <span>Lines: 24/180</span>
            <span>Tab Size: 4</span>
          </div>
          <div>Python 3.12.2 (Django core runtime)</div>
        </div>
      </Html>
    </group>
  );
};

// Left Vertical Monitor
const LeftMonitor: React.FC = () => {
  return (
    <group position={[-1.9, 0.4, -0.2]} rotation={[0, 0.45, 0.05]}>
      <mesh castShadow>
        <boxGeometry args={[0.8, 1.4, 0.05]} />
        <meshStandardMaterial color="#080718" roughness={0.7} />
      </mesh>
      
      {/* Emissive frame border */}
      <mesh position={[0, 0, -0.01]}>
        <boxGeometry args={[0.83, 1.43, 0.03]} />
        <meshBasicMaterial color="#00f5d4" transparent opacity={0.3} />
      </mesh>

      <Html
        transform
        distanceFactor={1.2}
        position={[0, 0, 0.03]}
        className="w-[200px] h-[340px] bg-black/90 border border-cyber-cyan/25 rounded p-3 select-none flex flex-col font-mono text-[8px] relative scanline overflow-hidden"
      >
        <div className="text-cyan-400 font-bold border-b border-cyber-cyan/20 pb-1 flex items-center gap-1">
          <Server className="w-3 h-3 text-cyber-cyan" />
          <span>SERVER HEALTH</span>
        </div>
        
        <div className="flex-1 flex flex-col justify-around py-3 text-slate-400 text-left">
          <div>
            <div className="flex justify-between text-[7px] mb-0.5">
              <span>Django DB Workers</span>
              <span className="text-green-400">Active (4)</span>
            </div>
            <div className="w-full bg-white/15 h-1 rounded overflow-hidden">
              <div className="bg-cyber-cyan h-full w-[78%] animate-pulse"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[7px] mb-0.5">
              <span>Redis Cluster Cache</span>
              <span className="text-green-400">92k req/s</span>
            </div>
            <div className="w-full bg-white/15 h-1 rounded overflow-hidden">
              <div className="bg-cyber-purple h-full w-[91%]"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[7px] mb-0.5">
              <span>GPU Model Training</span>
              <span className="text-cyber-pink">Core Temp: 68C</span>
            </div>
            <div className="w-full bg-white/15 h-1 rounded overflow-hidden">
              <div className="bg-cyber-pink h-full w-[54%]"></div>
            </div>
          </div>
          
          <div className="bg-white/5 border border-white/5 rounded p-1.5 text-[7px] text-emerald-400 leading-tight">
            <span className="font-bold text-white block border-b border-white/5 pb-0.5 mb-1">CORE LOGS</span>
            <div>14:59:02 [SYNC] db connect success</div>
            <div>14:59:03 [AI_COMPILER] task_fin: 98s</div>
            <div>14:59:04 [SYS] heartbeat secure</div>
          </div>
        </div>
      </Html>
    </group>
  );
};

// Right Vertical Monitor
const RightMonitor: React.FC = () => {
  return (
    <group position={[1.9, 0.4, -0.2]} rotation={[0, -0.45, -0.05]}>
      <mesh castShadow>
        <boxGeometry args={[0.8, 1.4, 0.05]} />
        <meshStandardMaterial color="#080718" roughness={0.7} />
      </mesh>
      
      {/* Emissive frame border */}
      <mesh position={[0, 0, -0.01]}>
        <boxGeometry args={[0.83, 1.43, 0.03]} />
        <meshBasicMaterial color="#f72585" transparent opacity={0.3} />
      </mesh>

      <Html
        transform
        distanceFactor={1.2}
        position={[0, 0, 0.03]}
        className="w-[200px] h-[340px] bg-black/90 border border-cyber-pink/25 rounded p-3 select-none flex flex-col font-mono text-[8px] relative scanline overflow-hidden"
      >
        <div className="text-pink-400 font-bold border-b border-cyber-pink/20 pb-1 flex items-center gap-1">
          <Network className="w-3 h-3 text-cyber-pink" />
          <span>NET CONNECTIONS</span>
        </div>
        
        <div className="flex-1 flex flex-col justify-around py-3 text-slate-400 text-left">
          <div className="bg-white/5 border border-white/5 rounded p-2 text-center text-cyber-pink animate-pulse mb-1">
            <div className="text-[12px] font-bold">140.2 Gbps</div>
            <div className="text-[6px] text-slate-400 tracking-wider">AGGREGATE BANDWIDTH</div>
          </div>
          
          <div className="border border-white/10 rounded p-1.5 flex flex-col gap-1 text-[7px]">
            <div className="flex justify-between border-b border-white/5 pb-0.5">
              <span className="text-white font-bold">NODE ENDPOINT</span>
              <span className="text-white font-bold">PING</span>
            </div>
            <div className="flex justify-between text-cyan-400">
              <span>● django-rest-api</span>
              <span>12ms</span>
            </div>
            <div className="flex justify-between text-purple-400">
              <span>● llm-agent-worker</span>
              <span>45ms</span>
            </div>
            <div className="flex justify-between text-pink-400">
              <span>● vector-db-replica</span>
              <span>8ms</span>
            </div>
          </div>

          <div className="text-[7px] text-slate-500 leading-normal border-t border-white/5 pt-2">
            <div>SECURE HANDSHAKE STATUS:</div>
            <div className="text-green-400 font-bold">SHIELD INTEGRITY: 100%</div>
            <div className="text-green-400 font-bold">AUTH: TOKEN_ACCEPTED</div>
          </div>
        </div>
      </Html>
    </group>
  );
};

// Keyboard Block with RGB lights
const Keyboard: React.FC = () => {
  return (
    <group position={[0, -0.38, 0.45]}>
      {/* Keyboard Case */}
      <mesh castShadow>
        <boxGeometry args={[0.9, 0.04, 0.28]} />
        <meshStandardMaterial color="#121124" roughness={0.8} />
      </mesh>
      
      {/* RGB light band beneath keyboard */}
      <mesh position={[0, -0.022, 0]}>
        <boxGeometry args={[0.92, 0.008, 0.3]} />
        <meshBasicMaterial color="#00f5d4" />
      </mesh>

      {/* Floating Hologram Code Snippet above keyboard */}
      <FloatGroup speed={1.5} floatRange={0.06}>
        <group position={[0, 0.25, 0.1]} rotation={[-0.3, 0, 0]}>
          <Html
            transform
            distanceFactor={0.8}
            className="w-[180px] h-[55px] glass-card border border-cyber-cyan/30 rounded-lg p-2 flex flex-col font-mono text-[7px] leading-snug select-none text-left shadow-lg"
          >
            <div className="text-cyber-cyan font-bold border-b border-cyber-cyan/20 pb-0.5 mb-1 flex items-center gap-1">
              <TermIcon className="w-2.5 h-2.5" />
              <span>ACTIVE DEPLOYMENT SYNC</span>
            </div>
            <div className="text-slate-400 font-normal">
              <div>deploy_id: <span className="text-amber-400">#9084</span></div>
              <div className="text-green-400 font-semibold animate-pulse">● SYSTEM REPLICATION ONLINE</div>
            </div>
          </Html>
        </group>
      </FloatGroup>
    </group>
  );
};

// Hovering Small Drone camera
const HoveringDrone: React.FC = () => {
  const ref = useRef<THREE.Group>(null);
  const lensRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    
    // Hover animation
    ref.current.position.y = 0.8 + Math.sin(t * 1.5) * 0.15;
    ref.current.position.x = -2.1 + Math.cos(t * 0.8) * 0.12;
    ref.current.position.z = 0.3 + Math.sin(t * 0.5) * 0.1;
    
    // Smoothly face the center of the desk setup
    ref.current.rotation.y = 0.5 + Math.sin(t * 0.4) * 0.1;
    
    // Blinking lights
    if (lensRef.current) {
      const scale = 1.0 + Math.sin(t * 8.0) * 0.1;
      lensRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group ref={ref}>
      {/* Drone core chassis */}
      <mesh castShadow>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#0b0a1f" roughness={0.3} metalness={0.8} />
      </mesh>
      
      {/* Left Propeller wing arm */}
      <mesh position={[-0.2, 0, 0]} rotation={[0, 0, -0.2]}>
        <boxGeometry args={[0.18, 0.02, 0.04]} />
        <meshStandardMaterial color="#1a1836" />
      </mesh>
      {/* Right Propeller wing arm */}
      <mesh position={[0.2, 0, 0]} rotation={[0, 0, 0.2]}>
        <boxGeometry args={[0.18, 0.02, 0.04]} />
        <meshStandardMaterial color="#1a1836" />
      </mesh>

      {/* Glowing neon green sensor lens */}
      <mesh ref={lensRef} position={[0, -0.04, 0.08]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color="#00f5d4" />
      </mesh>

      {/* Blinking signal beacon on wings */}
      <mesh position={[-0.25, 0.02, 0]}>
        <sphereGeometry args={[0.015, 8, 8]} />
        <meshBasicMaterial color="#f72585" />
      </mesh>
      <mesh position={[0.25, 0.02, 0]}>
        <sphereGeometry args={[0.015, 8, 8]} />
        <meshBasicMaterial color="#00f5d4" />
      </mesh>
    </group>
  );
};

// Holographic Rotating Wireframe Globe behind workstation
const RotatingGlobe: React.FC = () => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.08;
    ref.current.rotation.x = state.clock.getElapsedTime() * 0.03;
  });

  return (
    <mesh ref={ref} position={[0, 0.5, -2.5]}>
      <sphereGeometry args={[1.5, 18, 18]} />
      <meshBasicMaterial color="#9d4edd" wireframe transparent opacity={0.06} />
    </mesh>
  );
};

// Glowing Glass desk top
const GlassDesk: React.FC = () => {
  return (
    <group position={[0, -0.42, 0]}>
      {/* Glass Top board */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[4.4, 0.03, 1.3]} />
        <meshStandardMaterial 
          color="#060517" 
          roughness={0.1} 
          metalness={0.9} 
          transparent 
          opacity={0.88} 
        />
      </mesh>
      
      {/* Neon purple strip along desk backside */}
      <mesh position={[0, 0, -0.63]}>
        <boxGeometry args={[4.42, 0.01, 0.015]} />
        <meshBasicMaterial color="#9d4edd" />
      </mesh>
      
      {/* Neon cyan strip along desk frontside */}
      <mesh position={[0, 0, 0.63]}>
        <boxGeometry args={[4.42, 0.01, 0.015]} />
        <meshBasicMaterial color="#00f5d4" />
      </mesh>
    </group>
  );
};

// Main Workstation Scene containing all subcomponents
const Workstation: React.FC = () => {
  const baseGroupRef = useRef<THREE.Group>(null);

  // Implement mouse parallax tilt
  useFrame((state) => {
    if (!baseGroupRef.current) return;
    const targetX = state.pointer.x * 0.12;
    const targetY = state.pointer.y * 0.08;
    
    // Smooth interpolation (lerp)
    baseGroupRef.current.rotation.y = THREE.MathUtils.lerp(baseGroupRef.current.rotation.y, targetX, 0.05);
    baseGroupRef.current.rotation.x = THREE.MathUtils.lerp(baseGroupRef.current.rotation.x, -targetY, 0.05);
  });

  return (
    <group ref={baseGroupRef} position={[0, -0.2, 0]}>
      {/* Workstation Modules */}
      <GlassDesk />
      <UltrawideMonitor />
      <LeftMonitor />
      <RightMonitor />
      <Keyboard />
      <AIOrb />
      <HoveringDrone />
      <RotatingGlobe />
      
      {/* Desktop computer chassis placed under desk */}
      <mesh position={[-1.5, -0.85, 0.2]} castShadow>
        <boxGeometry args={[0.3, 0.5, 0.58]} />
        <meshStandardMaterial color="#050410" roughness={0.4} />
      </mesh>
      {/* Glowing RGB fans inside computer chassis under desk */}
      <mesh position={[-1.5, -0.85, 0.495]}>
        <planeGeometry args={[0.26, 0.46]} />
        <meshBasicMaterial color="#9d4edd" transparent opacity={0.25} />
      </mesh>
    </group>
  );
};

export const WorkstationCanvas: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[500px] lg:min-h-[620px] relative rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing select-none">
      
      {/* Decorative Canvas HUD overlays */}
      <div className="absolute top-4 left-4 z-10 font-mono text-[9px] text-cyber-cyan tracking-widest flex items-center gap-1.5 pointer-events-none select-none">
        <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-ping shrink-0"></span>
        <span>HOLOGRAPHIC_FEED_STABLE [60 FPS]</span>
      </div>

      <div className="absolute bottom-4 right-4 z-10 font-mono text-[9px] text-cyber-purple tracking-widest flex items-center gap-1.5 pointer-events-none select-none border border-cyber-purple/20 px-2 py-0.5 rounded bg-black/60">
        <span>INTERACTION: MOUSE PARALLAX / ORBIT</span>
      </div>

      {/* R3F Canvas */}
      <Canvas
        camera={{ position: [0, 0.6, 2.5], fov: 60 }}
        shadows
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        {/* Deep navy atmospheric fog */}
        <color attach="background" args={['#020208']} />
        <fog attach="fog" args={['#020208', 3, 7]} />

        {/* Global Space Particles */}
        <StarParticles />

        {/* Ambient environment lighting */}
        <ambientLight intensity={0.4} />
        
        {/* Dynamic spotlights to add sharp neon cyber reflections */}
        <directionalLight 
          position={[0, 5, 2]} 
          intensity={0.6} 
          castShadow 
          shadow-mapSize={[1024, 1024]}
        />
        
        {/* Purple neon point light */}
        <pointLight position={[-2, 1, 1]} color="#9d4edd" intensity={1.8} distance={5} />
        
        {/* Cyan neon point light */}
        <pointLight position={[2, 1, 1]} color="#00f5d4" intensity={1.8} distance={5} />

        {/* Deep pink ambient bottom glow representing desk fog backlighting */}
        <pointLight position={[0, -0.6, -0.5]} color="#f72585" intensity={2.5} distance={4} />

        {/* Floating Workstation Group */}
        <FloatGroup speed={0.8} floatRange={0.05}>
          <Workstation />
        </FloatGroup>

        {/* Controls allowing slight manual rotation */}
        <OrbitControls 
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 2.5}
          maxAzimuthAngle={Math.PI / 8}
          minAzimuthAngle={-Math.PI / 8}
        />
      </Canvas>
    </div>
  );
};
export default WorkstationCanvas;
