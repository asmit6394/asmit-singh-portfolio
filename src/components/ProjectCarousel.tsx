import { useState } from 'react';
import { motion, AnimatePresence, PanInfo, useMotionValue, useTransform, useSpring } from 'motion/react';
import { ExternalLink, MousePointerClick } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { projects } from '../data/projects';

function ProjectCard({ card, index, cycleCards }: { card: typeof projects[0], index: number, cycleCards: () => void }) {
  const isFront = index === 0;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const navigate = useNavigate();
  
  // Drag rotation
  const rotateZ = useTransform(x, [-200, 200], [-10, 10]);
  
  // Hover tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), { damping: 20, stiffness: 150 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), { damping: 20, stiffness: 150 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isFront) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = e.clientX - rect.left;
    const mouseYPos = e.clientY - rect.top;
    mouseX.set(mouseXPos / width - 0.5);
    mouseY.set(mouseYPos / height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleDragEnd = (e: any, info: PanInfo) => {
    if (info.offset.x > 100 || info.offset.x < -100 || info.offset.y > 100 || info.offset.y < -100) {
      cycleCards();
    }
  };

  const Icon = card.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8, y: 100 }}
      animate={{ 
        opacity: 1 - index * 0.15,
        scale: 1 - index * 0.05,
        y: index * 24,
        z: -index * 40,
        rotateX: isFront ? 0 : index * 2,
      }}
      exit={{ opacity: 0, scale: 1.1, y: -100, z: 100, rotateZ: 10 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{ 
        x, 
        y, 
        rotateZ,
        transformOrigin: "top center",
        zIndex: projects.length - index
      }}
      drag={isFront ? true : false}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      onDragEnd={isFront ? handleDragEnd : undefined}
      className={`absolute w-full max-w-[320px] sm:max-w-[380px] aspect-[4/5] rounded-[32px] cursor-grab active:cursor-grabbing ${isFront ? 'hover:shadow-2xl' : 'pointer-events-none'}`}
    >
      <motion.div 
        style={{ rotateX: isFront ? rotateX : 0, rotateY: isFront ? rotateY : 0, transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`w-full h-full relative overflow-hidden rounded-[32px] border ${card.border} bg-[#0a0a0a] shadow-2xl flex flex-col justify-between group`}
      >
        {/* Real Website Preview Image */}
        <div className="absolute inset-0 z-0">
          <img src={card.image} alt={card.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-all duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
          <div className={`absolute inset-0 bg-gradient-to-br ${card.color} mix-blend-overlay opacity-50`} />
        </div>

        {/* Top Content */}
        <div className="relative z-10 p-8 flex justify-between items-start" style={{ transform: "translateZ(30px)" }}>
          <div className="w-12 h-12 rounded-2xl bg-black/40 flex items-center justify-center border border-white/20 backdrop-blur-md shadow-lg">
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div className="text-[10px] font-black uppercase tracking-widest text-white/80 bg-black/40 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Live
          </div>
        </div>

        {/* Bottom Content */}
        <div className="relative z-10 p-8 pt-0" style={{ transform: "translateZ(40px)" }}>
          <h3 className="text-3xl font-black text-white mb-3 tracking-tight drop-shadow-lg">{card.title}</h3>
          <p className="text-sm text-white/80 font-medium leading-relaxed mb-6 drop-shadow-md">
            {card.desc}
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {card.tags.map(tag => (
              <span key={tag} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-[10px] font-bold text-white uppercase tracking-wider backdrop-blur-md">
                {tag}
              </span>
            ))}
          </div>
          
          {/* Interactive Button */}
          {isFront && (
            <motion.button 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,1)", color: "#000" }}
              whileTap={{ scale: 0.98 }}
              onClick={(e) => { e.stopPropagation(); navigate(`/project/${card.slug}`); }}
              className="w-full py-4 rounded-xl bg-white/10 border border-white/20 backdrop-blur-md text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-lg"
            >
              <ExternalLink className="w-4 h-4" />
              View Project
            </motion.button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectCarousel() {
  const [cards, setCards] = useState(projects);

  const cycleCards = () => {
    setCards((prev) => {
      const newCards = [...prev];
      const first = newCards.shift();
      if (first) newCards.push(first);
      return newCards;
    });
  };

  return (
    <div className="relative w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] flex items-center justify-center" style={{ perspective: "1200px" }}>
      <AnimatePresence mode="popLayout">
        {cards.map((card, index) => (
          <ProjectCard key={card.id} card={card} index={index} cycleCards={cycleCards} />
        ))}
      </AnimatePresence>
      
      {/* Instructions */}
      <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 flex items-center gap-2 whitespace-nowrap">
        <MousePointerClick className="w-3 h-3" />
        Swipe or Click to explore
      </div>
    </div>
  );
}
