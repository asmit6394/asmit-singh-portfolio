import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

export default function AcronymCard({ item, index }: { item: { letter: string, word: string, description: string }, index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { damping: 20, stiffness: 150 });
  const mouseYSpring = useSpring(y, { damping: 20, stiffness: 150 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-10, 10]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, rotateX: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ perspective: 1000 }}
      className="w-full"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative w-full p-6 lg:p-8 rounded-[32px] bg-white border border-black/5 shadow-xl hover:shadow-2xl hover:shadow-brand-accent/20 transition-all duration-500 flex flex-col sm:flex-row sm:items-center gap-6 overflow-hidden"
      >
        {/* 3D Background Letter */}
        <div 
          className="absolute right-4 -bottom-8 sm:-bottom-12 text-[150px] sm:text-[200px] font-black text-black/[0.03] group-hover:text-brand-accent/10 transition-colors duration-500 pointer-events-none select-none leading-none"
          style={{ transform: "translateZ(-30px)" }}
        >
          {item.letter}
        </div>

        <div style={{ transform: "translateZ(40px)" }} className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-6 w-full">
          <div className="w-16 h-16 shrink-0 rounded-2xl bg-black/5 flex items-center justify-center group-hover:bg-brand-accent transition-colors duration-500 shadow-inner">
            <span className="text-3xl font-black text-black/40 group-hover:text-white transition-colors duration-500">{item.letter}</span>
          </div>
          <div>
            <h4 className="text-xl lg:text-2xl font-black mb-2 uppercase tracking-tighter text-black/80 group-hover:text-black transition-colors break-words">{item.word}</h4>
            <p className="text-sm lg:text-base text-black/50 leading-relaxed font-medium group-hover:text-black/70 transition-colors">{item.description}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
