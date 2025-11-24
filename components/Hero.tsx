import React, { useEffect, useState, useRef } from 'react';
import { SectionId } from '../types';
import { Facebook, Zap, Cpu } from 'lucide-react';

// --- DECORATIVE COMPONENTS ---
const GridOverlay = () => (
  <div className="absolute inset-0 z-0 pointer-events-none">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
  </div>
);

// Custom TikTok Icon
const TikTokIcon = ({ size = 24, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z"/>
  </svg>
);

// --- UTILS ---
const SCRAMBLE_CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?/~0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// --- MAIN COMPONENT ---
const Hero: React.FC = () => {
  // Use Refs for animation to avoid Re-renders (Performance Fix)
  const textContentRef = useRef<HTMLDivElement>(null);
  const modelContainerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [displayText, setDisplayText] = useState('DEVX.');

  // Optimized Mouse Parallax Logic
  useEffect(() => {
    let animationFrameId: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      targetX = (e.clientX - innerWidth / 2) / 50;
      targetY = (e.clientY - innerHeight / 2) / 50;
    };

    const animate = () => {
      // Smooth interpolation (Lerp)
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;

      if (modelContainerRef.current) {
        modelContainerRef.current.style.transform = `rotateY(${currentX}deg) rotateX(${-currentY}deg) translateZ(50px)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Optimized Scroll Parallax
  useEffect(() => {
    const handleScroll = () => {
        if (textContentRef.current) {
            textContentRef.current.style.transform = `translateY(${window.scrollY * 0.2}px)`;
        }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Text Scramble Effect
  useEffect(() => {
    let interval: any;
    let iteration = 0;
    const target = "DEVX.";
    
    interval = setInterval(() => {
      setDisplayText(prev => 
        target.split("").map((letter, index) => {
          if (index < iteration) return target[index];
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }).join("")
      );
      
      if (iteration >= target.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 30);

    return () => clearInterval(interval);
  }, []);

  // Optimized Particle System
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle resize
    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: { x: number; y: number; vx: number; vy: number; size: number; color: string }[] = [];
    // REDUCED PARTICLE COUNT FOR PERFORMANCE (60 -> 25)
    const particleCount = 25; 

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3, // Slower for smoother feel
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2,
        color: Math.random() > 0.5 ? '#00f2ea' : '#ff00ff'
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.4;
        ctx.fill();

        // Connect particles
        for (let j = i; j < particles.length; j++) {
          const dx = particles[j].x - p.x;
          const dy = particles[j].y - p.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(100, 100, 100, ${0.1 - distance / 1200})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);
    return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener('resize', resize);
    };
  }, []);

  const scrollToWork = () => {
    document.getElementById(SectionId.WORK)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id={SectionId.HOME} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 perspective-1000">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />
      <GridOverlay />
      
      {/* Decorative HUD Elements */}
      <div className="absolute top-24 left-10 hidden lg:block opacity-30 font-mono text-[10px] text-brand-teal">
        <div className="border-l border-t border-brand-teal w-8 h-8 absolute -top-2 -left-2"></div>
        <p>SYS.STATUS: ONLINE</p>
        <p>MEM.USAGE: 43%</p>
        <p>NET.LATENCY: 1ms</p>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Column: Text */}
        <div 
          ref={textContentRef}
          className="space-y-8 order-2 md:order-1 relative will-change-transform"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-sm backdrop-blur-md transition-colors cursor-default hover:border-brand-teal/50">
            <Cpu size={14} className="text-brand-teal animate-pulse" />
            <span className="font-mono text-xs text-brand-teal tracking-[0.2em] font-bold uppercase">
              System Ready
            </span>
          </div>
          
          <div className="relative">
            <h1 className="text-7xl lg:text-[8rem] font-black text-white tracking-tighter leading-[0.85] select-none mix-blend-difference">
              KHANG
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal via-white to-brand-purple animate-gradient-x">
                {displayText}
              </span>
            </h1>
            {/* Glitch Shadow */}
            <h1 className="absolute top-0 left-0 text-7xl lg:text-[8rem] font-black text-brand-purple opacity-20 tracking-tighter leading-[0.85] select-none pointer-events-none translate-x-[2px] animate-glitch blur-[1px]">
               KHANG
               <br />
               DEVX.
            </h1>
          </div>
          
          <p className="text-gray-400 max-w-lg text-lg leading-relaxed font-light pl-4 border-l-2 border-brand-teal/50 bg-gradient-to-r from-brand-teal/5 to-transparent py-2">
            The next generation of creative development. Born in <span className="text-white font-mono font-bold">2012</span>. <br/>
            Injecting <span className="text-brand-purple font-bold">code</span> into the web of 2030.
          </p>
          
          <div className="flex flex-wrap gap-6 pt-6">
            <button 
              onClick={scrollToWork}
              className="relative px-8 py-4 bg-transparent border border-white/20 text-white font-black uppercase tracking-wider overflow-hidden group hover:border-brand-teal transition-colors duration-300"
            >
              <span className="relative z-10 flex items-center gap-2 group-hover:text-black transition-colors duration-300">
                Initialize <Zap size={18} className="fill-current" />
              </span>
              <div className="absolute inset-0 bg-brand-teal transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
            </button>

            <div className="flex gap-4 items-center">
               <a 
                 href="https://www.facebook.com/khang.khang.854280/" 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className="relative p-3 group overflow-hidden border border-white/10 hover:border-blue-500 transition-colors"
               >
                  <Facebook size={24} className="text-gray-400 group-hover:text-blue-500 relative z-10 transition-colors" />
                  <div className="absolute inset-0 bg-blue-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
               </a>
               <a 
                 href="https://www.tiktok.com/@khangprokiller" 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className="relative p-3 group overflow-hidden border border-white/10 hover:border-pink-500 transition-colors"
               >
                  <TikTokIcon size={24} className="text-gray-400 group-hover:text-pink-500 relative z-10 transition-colors" />
                  <div className="absolute inset-0 bg-pink-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
               </a>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Holographic Model */}
        <div 
            className="relative flex justify-center items-center order-1 md:order-2 perspective-1000"
        >
          <div 
            ref={modelContainerRef}
            className="relative w-[300px] h-[400px] md:w-[400px] md:h-[500px] transition-transform duration-100 ease-out will-change-transform"
            style={{ 
                transformStyle: 'preserve-3d',
                transform: 'rotateY(0deg) rotateX(0deg) translateZ(50px)'
            }}
          >
             {/* Backplate */}
             <div className="absolute inset-0 bg-black/80 border border-brand-teal/20 backdrop-blur-xl translate-z-[-20px] shadow-2xl"></div>

             {/* Hologram Rings */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[120%] border border-dashed border-brand-teal/10 rounded-full animate-[spin_20s_linear_infinite] translate-z-[20px]"></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[100%] border border-dotted border-brand-purple/20 rounded-full animate-[spin_15s_linear_infinite_reverse] translate-z-[40px]"></div>

             {/* Main Avatar Image (UPDATED TO CODE INTERFACE) */}
             <div className="absolute inset-2 overflow-hidden bg-gray-900 border border-white/10 translate-z-[10px] group">
                <img 
                    src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop" 
                    alt="Coding Interface" 
                    className="w-full h-full object-cover opacity-90 transition-transform duration-500 scale-110 group-hover:scale-100 filter contrast-125"
                />
                
                {/* Scanline Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[size:100%_4px] opacity-20 pointer-events-none"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-brand-teal/50 shadow-[0_0_20px_#00f2ea] animate-[scan_3s_linear_infinite] pointer-events-none opacity-50"></div>
             </div>

             {/* Floating Info Cards (3D Elements) */}
             <div className="absolute -left-12 top-20 bg-black/90 border-l-2 border-brand-teal p-3 shadow-xl backdrop-blur-sm translate-z-[60px] animate-float">
                <div className="flex items-center gap-2 mb-1">
                    <Cpu size={12} className="text-brand-teal" />
                    <span className="text-[10px] font-mono text-gray-400">ENVIRONMENT</span>
                </div>
                <div className="text-sm font-bold text-white font-mono">VS_CODE_INSIDERS</div>
             </div>

             <div className="absolute -right-8 bottom-32 bg-black/90 border-r-2 border-brand-purple p-3 shadow-xl backdrop-blur-sm translate-z-[80px] animate-float" style={{ animationDelay: '1.5s' }}>
                <div className="flex items-center gap-2 mb-1">
                    <Zap size={12} className="text-brand-purple" />
                    <span className="text-[10px] font-mono text-gray-400">STATUS</span>
                </div>
                <div className="text-sm font-bold text-white font-mono">COMPILING...</div>
             </div>

          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Hero;