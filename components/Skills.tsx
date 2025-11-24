import React from 'react';
import { SectionId } from '../types';
import { Code2, Database, Layout, Box, Terminal, Cpu } from 'lucide-react';

const skillCategories = [
  {
    title: "Frontend",
    icon: <Layout className="text-brand-teal" />,
    skills: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vue.js"]
  },
  {
    title: "Creative",
    icon: <Box className="text-purple-400" />,
    skills: ["Three.js", "WebGL", "GSAP", "Framer Motion", "Blender"]
  },
  {
    title: "Backend",
    icon: <Database className="text-blue-400" />,
    skills: ["Node.js", "PostgreSQL", "Firebase", "Python", "GraphQL"]
  },
  {
    title: "Tools",
    icon: <Terminal className="text-yellow-400" />,
    skills: ["Git", "Docker", "Figma", "AWS", "Vercel"]
  }
];

const Skills: React.FC = () => {
  return (
    <section id={SectionId.SKILLS} className="py-24 bg-black relative">
       <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Technical <span className="text-brand-teal">Skills</span></h2>
          <p className="text-gray-400 max-w-2xl">
            My tech stack is designed for performance, scalability, and stunning visuals. I constantly explore new technologies to stay ahead of the curve.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="p-6 rounded-xl bg-[#0a0a0a] border border-gray-900 hover:border-brand-teal/30 transition-all duration-300 hover:-translate-y-1 group">
              <div className="mb-4 p-3 bg-gray-900 rounded-lg w-fit group-hover:bg-gray-800 transition-colors">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4 font-mono">{category.title}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-center text-gray-400 text-sm">
                    <div className="w-1.5 h-1.5 bg-brand-teal rounded-full mr-2 opacity-50 group-hover:opacity-100"></div>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;