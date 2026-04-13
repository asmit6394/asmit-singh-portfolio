import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'motion/react';

export default function HeroPortrait() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Mouse tracking for tilt and spotlight
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      mouseX.set((e.clientX - rect.left) / rect.width);
      mouseY.set((e.clientY - rect.top) / rect.height);
    }
  };

  // Parallax and zoom effects
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Spotlight template
  const mouseXPercent = useTransform(mouseX, x => x * 100);
  const mouseYPercent = useTransform(mouseY, y => y * 100);
  const spotlightBackground = useMotionTemplate`radial-gradient(800px circle at ${mouseXPercent}% ${mouseYPercent}%, rgba(59, 130, 246, 0.12) 0%, rgba(59, 130, 246, 0.03) 40%, transparent 80%)`;

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0a] py-24 md:py-0"
    >
      {/* Cinematic Grain Overlay */}
      <div className="absolute inset-0 z-50 pointer-events-none opacity-[0.05] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Spotlight Effect */}
      <motion.div 
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: spotlightBackground }}
      />

      {/* Main Composition */}
      <div className="relative w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center pt-20 md:pt-0">
        
        {/* Text Content - Left Side (Rule of Thirds) */}
        <motion.div 
          style={{ y: textY, opacity }}
          className="lg:col-span-5 z-30 order-2 lg:order-1 text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="text-[15vw] md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] mb-6 text-white">
              ASMIT<br/>
              <span className="text-brand-accent">SINGH</span>
            </h1>
            <p className="text-sm md:text-xl text-white/80 font-medium tracking-widest uppercase mb-12">
              Developer • Designer • Creator
            </p>
            
            <div className="flex items-center justify-center lg:justify-start gap-4 md:gap-8">
              <div className="w-8 md:w-12 h-px bg-white/20" />
              <p className="text-[10px] md:text-xs text-white/40 uppercase tracking-[0.3em] font-bold">
                Based in India / Working Worldwide
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Portrait Image - Right Side (Rule of Thirds) */}
        <motion.div 
          className="lg:col-span-7 relative z-20 order-1 lg:order-2 flex justify-center lg:justify-end"
          style={{ perspective: 1000 }}
        >
          <motion.div
            style={{ 
              rotateX, 
              rotateY,
              scale: imageScale,
              y: imageY,
              opacity
            }}
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[280px] sm:max-w-[350px] md:max-w-[450px] lg:max-w-[500px] aspect-[3/4] md:aspect-[4/5] rounded-[20px] md:rounded-[40px] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10 mx-auto bg-zinc-900"
          >
            {/* The Portrait */}
            <img 
              src="/portrait.png" 
              alt="Asmit Singh Portrait"
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />

            {/* Cinematic Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/50 via-transparent to-transparent" />
            
            {/* Rim Light Effect */}
            <div className="absolute inset-0 border-[1px] border-white/10 rounded-[40px] pointer-events-none" />
            <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(255,255,255,0.05)] pointer-events-none" />
          </motion.div>

          {/* Floating Decorative Elements */}
          <motion.div 
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 w-32 h-32 border border-white/10 rounded-full blur-sm pointer-events-none"
          />
        </motion.div>

      </div>

      {/* Background Depth Layers */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-accent/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[150px] animate-pulse" />
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/20 z-30"
      >
        <div className="w-px h-16 bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
        <span className="text-[8px] uppercase tracking-[0.5em] font-black">Scroll to Begin</span>
      </motion.div>
    </div>
  );
}
