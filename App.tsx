import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { AlertTriangle, Lock } from 'lucide-react';

const SecurityLayer: React.FC = () => {
  const [violation, setViolation] = useState(false);

  useEffect(() => {
    const preventActions = (e: Event) => {
      e.preventDefault();
      triggerViolation();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Disable F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U, Ctrl+S
      if (
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J')) ||
        (e.ctrlKey && e.key === 'U') ||
        (e.ctrlKey && e.key === 's')
      ) {
        e.preventDefault();
        triggerViolation();
      }
    };

    const triggerViolation = () => {
      setViolation(true);
      setTimeout(() => setViolation(false), 2000);
    };

    document.addEventListener('contextmenu', preventActions);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', preventActions);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (!violation) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center pointer-events-none">
      <div className="bg-red-500/10 border border-red-500/50 backdrop-blur-md px-8 py-4 rounded-lg flex items-center gap-4 animate-[pulse_0.2s_ease-in-out_infinite]">
        <AlertTriangle className="text-red-500" size={32} />
        <div>
          <h2 className="text-red-500 font-black tracking-widest text-xl font-mono">SECURITY PROTOCOL</h2>
          <p className="text-red-400 font-mono text-xs">SOURCE CODE ENCRYPTED. ACCESS DENIED.</p>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="relative w-full min-h-screen bg-[#030303] selection:bg-brand-teal selection:text-black text-white overflow-x-hidden">
      <SecurityLayer />
      
      {/* Light Noise Texture (CSS-based, no SVG filter for performance) */}
      <div className="fixed inset-0 z-[1] opacity-[0.03] pointer-events-none" 
           style={{ 
             backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
             backgroundSize: '150px 150px' // Tiling reduces GPU load compared to full screen filter
           }}>
      </div>

      {/* Global Vignette */}
      <div className="fixed inset-0 z-[2] pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]"></div>
      
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Work />
          <Skills />
          <Contact />
        </main>
      </div>
    </div>
  );
}

export default App;