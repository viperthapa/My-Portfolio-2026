import { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import ViperCreations from './components/ViperCreations';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';
import CustomCursor from './components/ThreeCanvas/CustomCursor';

function App() {

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* Custom Digital HUD Cursor */}
      <CustomCursor />

      {/* Futuristic Floating Chatbot Assistant */}
      <Chatbot />

      {/* Main Navbar */}
      <Navbar />

      {/* Page Content Containers */}
      <main className="min-h-screen bg-cyber-bg text-[var(--text-value)] select-none">

        {/* HERO SECTION */}
        <Hero />

        {/* ABOUT SECTION */}
        <About />

        {/* SKILLS SECTION */}
        <Skills />

        {/* PROJECTS SECTION */}
        <Projects />

        {/* TIMELINE SECTION */}
        <Timeline />

        {/* VIPER CREATIONS MOTORCYCLE TRAVEL SECTION */}
        <ViperCreations />

        {/* DEVELOPER DIODE CONSOLE BLOCK (Heatmap + Terminal) */}
        <section className="py-16 relative overflow-hidden select-none">
          {/* Background grid line accents */}
          <div className="absolute inset-0 cyber-grid opacity-10 -z-10"></div>
        </section>



        {/* CERTIFICATIONS SECTION */}
        {/* <Certifications /> */}

        {/* CONTACT HANDSHAKE SECTION */}
        <Contact />

      </main>

      {/* Decorative High-Tech footer */}
      <footer className="py-10 border-t border-white/5 bg-black/60 relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-10 -z-10"></div>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] text-slate-500 select-none">
          <div className="dark:text-slate-500 text-slate-400">
            © 2026 RAM KUMAR THAPA CORE SYSTEM. ALL DATA ENCRYPTED.
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
