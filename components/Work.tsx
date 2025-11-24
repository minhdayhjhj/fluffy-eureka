import React, { useState, useMemo, useRef } from 'react';
import { SectionId, Project } from '../types';
import { ExternalLink, Github, Globe, Layers, ArrowRight, X } from 'lucide-react';

const FB_LINK = "https://www.facebook.com/khang.khang.854280/";

const projects: Project[] = [
  {
    id: 1,
    title: "Khang_Analytics.tsx",
    category: "Data Visualization",
    shortDescription: "High-performance real-time analytics dashboard for distributed systems using WebGL instancing.",
    content: `
### The Challenge
Rendering thousands of real-time data points typically crushes browser performance. The goal was to build a dashboard that could visualize 10,000+ live nodes without dropping below 60fps.

### Technical Solution
I implemented **WebGL instancing** via Three.js to handle geometry efficiently. Instead of creating thousands of individual mesh objects, I used a single InstancedMesh, updating matrix transformations directly in the vertex shader.

- **WebSocket Worker:** Offloaded parsing of incoming binary data to a Web Worker to keep the main thread free for UI interactions.
- **D3 Integration:** Used D3 for calculating scales and axes, while letting Three.js handle the heavy rendering.
- **State Management:** Used Zustand for transient state updates to avoid React re-renders on every frame.
    `,
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
    technologies: ["React", "Three.js", "D3", "Tailwind"],
    demoUrl: FB_LINK,
    repoUrl: FB_LINK
  },
  {
    id: 2,
    title: "Neon_Shop.core",
    category: "System Architecture",
    shortDescription: "A headless e-commerce platform built with Next.js 14, Server Actions, and optimistic UI updates.",
    content: `
### Overview
A blazing fast headless e-commerce platform designed to separate the frontend presentation from the backend logic.

### Architecture
- **Next.js 14 App Router:** Fully leveraged React Server Components (RSC).
- **Optimistic UI:** Custom hook that predicts server responses.
- **Caching Strategy:** Aggressive caching on the edge.
    `,
    imageUrl: "https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=1600&auto=format&fit=crop",
    technologies: ["Next.js", "TypeScript", "Stripe", "Redis"],
    demoUrl: FB_LINK,
    repoUrl: FB_LINK
  },
  {
    id: 3,
    title: "Vortex_Engine.cpp",
    category: "Game Dev",
    shortDescription: "A custom 2D physics engine written in C++ and compiled to WASM for web usage.",
    content: `
### Project Goal
To understand the math behind game engines, I built a physics engine from scratch.

### Implementation Details
- **Quadtree Optimization:** Spatial partitioning system.
- **WebAssembly:** Compiled C++ core to WASM.
- **Integration:** JS API to interact with WASM module.
    `,
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1600&auto=format&fit=crop",
    technologies: ["C++", "WASM", "Canvas API", "Physics"],
    demoUrl: FB_LINK,
    repoUrl: FB_LINK
  },
  {
    id: 4,
    title: "Portfolio_V2",
    category: "Creative Frontend",
    shortDescription: "Current immersive portfolio focusing on micro-interactions, accessibility, and 3D CSS transforms.",
    content: `
### Design Philosophy
A portfolio that feels like a futuristic operating system.

### Styling Techniques
- **Glassmorphism:** Heavy use of backdrop-filter.
- **3D Transforms:** Cards utilize \`preserve-3d\`.
- **Performance:** GPU-accelerated animations.
    `,
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1600&auto=format&fit=crop",
    technologies: ["React", "Tailwind", "GSAP", "Vite"],
    demoUrl: FB_LINK,
    repoUrl: FB_LINK
  }
];

// --- 3D TILT CARD COMPONENT (OPTIMIZED) ---
const TiltCard: React.FC<{ project: Project; onClick: () => void }> = ({ project, onClick }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !glowRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate rotation (-5 to 5 degrees)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 5; 
    const rotateX = ((centerY - y) / centerY) * 5;

    // Apply transform directly to DOM to avoid Re-render
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1, 1, 1)`;
    
    // Update Glare
    const glowX = (x / rect.width) * 100;
    const glowY = (y / rect.height) * 100;
    
    glowRef.current.style.opacity = '1';
    glowRef.current.style.top = `${glowY}%`;
    glowRef.current.style.left = `${glowX}%`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current || !glowRef.current) return;
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    glowRef.current.style.opacity = '0';
  };

  return (
    <div 
      className="perspective-1000 cursor-pointer h-[450px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <div 
        ref={cardRef}
        className="w-full h-full relative bg-[#0F0F0F] border border-white/5 overflow-hidden transition-all duration-100 ease-linear shadow-xl group will-change-transform"
        style={{
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Glare Effect */}
        <div 
            ref={glowRef}
            className="absolute z-50 pointer-events-none w-full h-full rounded-full bg-radial-gradient from-white/10 to-transparent blur-xl transition-opacity duration-300"
            style={{
                opacity: 0,
                transform: 'translate(-50%, -50%)',
                background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(0,0,0,0) 60%)'
            }}
        />

        {/* Image Section */}
        <div className="h-[280px] w-full relative overflow-hidden">
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out filter grayscale-[0.3] group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
            
            <div className="absolute top-4 left-4 z-20 bg-black/80 backdrop-blur border border-white/10 px-3 py-1 text-[10px] font-mono text-brand-teal uppercase tracking-widest shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                {project.category}
            </div>
        </div>

        {/* Content Section */}
        <div className="p-8 relative z-10 flex flex-col h-[170px] justify-between border-t border-white/5 bg-[#0a0a0a]">
            <div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-brand-teal transition-colors flex items-center justify-between">
                    {project.title}
                    <ArrowRight size={20} className="text-gray-600 -translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                    {project.shortDescription}
                </p>
            </div>
            
            <div className="flex flex-wrap gap-2 pt-2">
                {project.technologies.slice(0, 4).map(tech => (
                    <span key={tech} className="text-[10px] text-gray-600 group-hover:text-gray-400 font-mono uppercase tracking-wider transition-colors border border-gray-800 px-2 py-1">{tech}</span>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}

// Markdown Parser
const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
  const renderLine = (line: string, index: number) => {
    if (line.startsWith('### ')) {
      return <h3 key={index} className="text-xl font-bold text-white mt-8 mb-4 font-mono border-l-4 border-brand-purple pl-3">{line.replace('### ', '')}</h3>;
    }
    if (line.startsWith('- ')) {
      return (
        <div key={index} className="flex items-start gap-3 mb-3 ml-1 text-gray-300">
           <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-teal shrink-0 shadow-[0_0_5px_#00f2ea]"></span>
           <span className="leading-relaxed" dangerouslySetInnerHTML={{ __html: parseBold(line.replace('- ', '')) }} />
        </div>
      );
    }
    if (line.trim() === '') {
      return <div key={index} className="h-4"></div>;
    }
    return <p key={index} className="text-gray-400 leading-relaxed mb-2" dangerouslySetInnerHTML={{ __html: parseBold(line) }} />;
  };

  const parseBold = (text: string) => {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
  };

  return (
    <div className="prose prose-invert max-w-none">
      {content.split('\n').map((line, idx) => renderLine(line, idx))}
    </div>
  );
};

const Work: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", ...Array.from(new Set(projects.map(p => p.category)))];

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    const isCategoryMatch = projects.some(p => p.category === activeFilter);
    return isCategoryMatch 
      ? projects.filter(p => p.category === activeFilter)
      : projects.filter(p => p.technologies.includes(activeFilter));
  }, [activeFilter]);

  const openProject = (project: Project) => {
    setSelectedProject(project);
    setIsClosing(false);
    document.body.style.overflow = 'hidden';
  };

  const closeProject = () => {
    setIsClosing(true);
    setTimeout(() => {
      setSelectedProject(null);
      setIsClosing(false);
      document.body.style.overflow = 'auto';
    }, 300);
  };

  return (
    <section id={SectionId.WORK} className="py-32 relative overflow-hidden bg-black">
      <style>{`
        @keyframes modalSlideUp {
          from { opacity: 0; transform: translateY(100px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>

      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-teal/5 rounded-full blur-[150px] pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-purple/5 rounded-full blur-[150px] pointer-events-none translate-y-1/2 -translate-x-1/2"></div>
      
      {/* Decorative Grid Lines */}
      <div className="absolute top-24 w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>
      <div className="absolute bottom-24 w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 mb-2 text-brand-teal font-mono text-xs tracking-widest uppercase">
                <span className="w-2 h-2 bg-brand-teal rounded-full animate-pulse"></span>
                Selected Works
            </div>
            <h2 className="text-5xl font-black text-white mb-4 tracking-tighter">
              FEATURED <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-purple">PROJECTS</span>
            </h2>
            <p className="text-gray-400 max-w-xl text-lg font-light">
              Experimental code, system architecture, and visual design.
            </p>
          </div>
          
          <div className="flex gap-2 mt-6 md:mt-0 flex-wrap">
             {categories.map((cat) => (
               <button
                 key={cat}
                 onClick={() => setActiveFilter(cat)}
                 className={`px-4 py-2 rounded-sm border text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                   activeFilter === cat
                     ? "bg-brand-teal text-black border-brand-teal shadow-[0_0_15px_rgba(45,212,191,0.3)]"
                     : "bg-transparent text-gray-500 border-gray-800 hover:border-gray-600 hover:text-white"
                 }`}
               >
                 {cat}
               </button>
             ))}
          </div>
        </div>

        {/* Projects Grid with 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {filteredProjects.map((project) => (
            <TiltCard key={project.id} project={project} onClick={() => openProject(project)} />
          ))}
        </div>
      </div>

      {/* Enhanced Project Modal */}
      {selectedProject && (
        <div className={`fixed inset-0 z-[200] flex items-center justify-center p-0 md:p-6 ${isClosing ? 'pointer-events-none' : ''}`}>
          <div 
            className={`absolute inset-0 bg-black/90 backdrop-blur-md transition-opacity duration-300 ${isClosing ? 'opacity-0' : 'opacity-100'}`} 
            onClick={closeProject}
          ></div>
          
          <div className={`relative w-full max-w-6xl h-full md:h-[90vh] bg-[#0c0c0c] border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row transition-all duration-500 ${isClosing ? 'translate-y-[50px] opacity-0' : 'animate-[modalSlideUp_0.4s_cubic-bezier(0.16,1,0.3,1)]'}`}>
             
             {/* Close Button Mobile */}
             <button onClick={closeProject} className="absolute top-4 right-4 z-50 p-2 bg-black/50 rounded-full text-white md:hidden">
                <X size={24} />
             </button>

             {/* Sidebar */}
             <div className="w-full md:w-[400px] bg-[#080808] border-b md:border-b-0 md:border-r border-white/5 flex flex-col shrink-0 overflow-y-auto custom-scrollbar">
                <div className="h-[250px] relative shrink-0 group">
                    <img src={selectedProject.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent"></div>
                    <div className="absolute inset-0 bg-brand-teal/10 mix-blend-overlay"></div>
                </div>
                
                <div className="p-8 space-y-8">
                    <div>
                        <h2 className="text-3xl font-black text-white mb-2 leading-none tracking-tight">{selectedProject.title}</h2>
                        <span className="text-brand-purple font-mono text-xs uppercase tracking-widest border border-brand-purple/30 px-2 py-1 rounded-sm bg-brand-purple/10">{selectedProject.category}</span>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                            <Layers size={14} /> Technologies
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {selectedProject.technologies.map(tech => (
                                <span
                                    key={tech}
                                    className="px-3 py-1.5 bg-white/5 border border-white/5 rounded-sm text-xs text-gray-300 font-mono"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-3 pt-4">
                         <a 
                            href={selectedProject.demoUrl} 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 w-full py-4 bg-brand-teal text-black font-bold uppercase tracking-wider hover:bg-white transition-all text-sm group"
                         >
                             <Globe size={16} /> Contact for Demo <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                         </a>
                         <a 
                            href={selectedProject.repoUrl} 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 w-full py-4 bg-transparent border border-white/20 text-white font-mono text-sm hover:bg-white/5 transition-all uppercase tracking-wider hover:border-white"
                         >
                             <Github size={16} /> Source Code (FB)
                         </a>
                    </div>
                </div>
             </div>

             {/* Main Content Area */}
             <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#0c0c0c] relative">
                 <div className="p-8 md:p-16 max-w-4xl mx-auto">
                    {/* Header Controls Desktop */}
                    <div className="hidden md:flex justify-end mb-8">
                        <button onClick={closeProject} className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors">
                            <X size={24} />
                        </button>
                    </div>

                    <div className="mb-12">
                        <p className="text-2xl text-white leading-relaxed font-light border-l-4 border-brand-teal pl-6">
                            {selectedProject.shortDescription}
                        </p>
                    </div>

                    {/* Markdown Content */}
                    <MarkdownRenderer content={selectedProject.content} />
                    
                    <div className="mt-24 pt-8 border-t border-white/5 flex justify-between items-center text-gray-600 font-mono text-xs uppercase">
                        <span>Project ID: {selectedProject.id.toString().padStart(4, '0')}</span>
                        <span>End of Stream</span>
                    </div>
                 </div>
             </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;