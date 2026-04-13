import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2, Terminal, Palette, Cpu, ChevronDown } from 'lucide-react';

const skills = [
  { 
    icon: Code2, 
    name: "Programming", 
    items: [
      { name: "Java (Expert)", tags: ["Backend", "Core"] },
      { name: "TypeScript", tags: ["React", "Node.js"] },
      { name: "Python", tags: ["Data", "Scripts"] },
      { name: "C++", tags: ["Algorithms"] }
    ], 
    activeBg: "bg-blue-500", 
    glow: "bg-blue-500",
    description: "Expertise in building scalable and efficient applications."
  },
  { 
    icon: Terminal, 
    name: "Core", 
    items: [
      { name: "DSA", tags: ["Optimization"] },
      { name: "Architecture", tags: ["Microservices"] },
      { name: "DBMS", tags: ["PostgreSQL", "Redis"] },
      { name: "Data Viz", tags: ["D3.js", "React"] }
    ], 
    activeBg: "bg-emerald-500", 
    glow: "bg-emerald-500",
    description: "Strong foundation in algorithms and system design."
  },
  { 
    icon: Palette, 
    name: "Design", 
    items: [
      { name: "UI/UX", tags: ["Lumina System"] },
      { name: "Figma", tags: ["Prototyping"] },
      { name: "Frontend", tags: ["React", "Tailwind"] },
      { name: "Motion", tags: ["GSAP", "Framer"] }
    ], 
    activeBg: "bg-orange-500", 
    glow: "bg-orange-500",
    description: "Crafting intuitive and visually stunning user experiences."
  },
  { 
    icon: Cpu, 
    name: "Tools", 
    items: [
      { name: "Git", tags: ["Version Control"] },
      { name: "Docker", tags: ["Nexus API"] },
      { name: "AWS", tags: ["Deployment"] },
      { name: "IntelliJ", tags: ["IDE"] }
    ], 
    activeBg: "bg-purple-500", 
    glow: "bg-purple-500",
    description: "Proficient with modern development and deployment workflows."
  }
];

export default function SkillShowcase() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-4 w-full">
      {skills.map((skill, i) => {
        const Icon = skill.icon;
        const isExpanded = expandedIndex === i;
        
        return (
          <motion.div 
            layout
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            onClick={() => setExpandedIndex(isExpanded ? null : i)}
            className={`group relative p-6 md:p-8 rounded-[32px] border transition-all duration-500 overflow-hidden cursor-pointer ${isExpanded ? 'bg-white shadow-2xl shadow-black/5 border-black/10' : 'bg-black/5 border-black/5 hover:bg-black/10'}`}
          >
            {/* Ambient Background Glow */}
            <div className={`absolute -right-10 -top-10 w-40 h-40 rounded-full blur-3xl transition-opacity duration-500 ${skill.glow} ${isExpanded ? 'opacity-10' : 'opacity-0 group-hover:opacity-5'}`} />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 shrink-0 flex items-center justify-center rounded-2xl text-white shadow-sm transition-all duration-500 ${isExpanded ? skill.activeBg + ' rotate-0 scale-110' : 'bg-[#0a0a0a] rotate-3 group-hover:rotate-0'}`}>
                    <Icon className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <h4 className="text-lg font-black uppercase tracking-widest text-black/80">{skill.name}</h4>
                </div>
                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isExpanded ? 'bg-black/10' : 'bg-black/5 group-hover:bg-black/10'}`}
                >
                  <ChevronDown className="w-4 h-4 text-black/40" />
                </motion.div>
              </div>
              
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pt-6 pb-2">
                      <p className="text-xs font-bold text-black/40 uppercase tracking-wider mb-6">
                        {skill.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {skill.items.map((item, j) => (
                          <div 
                            key={j}
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-black/5 hover:bg-black transition-colors duration-300 cursor-default shadow-sm group/skill"
                          >
                            <span className="text-[11px] font-bold text-black/80 group-hover/skill:text-white uppercase tracking-wider transition-colors">
                              {item.name}
                            </span>
                            {item.tags && item.tags.length > 0 && (
                              <div className="flex items-center gap-1.5 border-l border-black/10 pl-2 group-hover/skill:border-white/20 transition-colors">
                                {item.tags.map((tag, k) => (
                                  <span key={k} className="text-[9px] font-semibold text-black/40 group-hover/skill:text-white/60 uppercase tracking-widest bg-black/5 group-hover/skill:bg-white/10 px-1.5 py-0.5 rounded-md transition-colors">
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
