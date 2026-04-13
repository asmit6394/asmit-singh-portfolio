import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ExternalLink, Github, PlayCircle, Zap, Shield, ArrowRight } from 'lucide-react';
import { projects } from '../data/projects';

export default function ProjectDemo() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projects.find(p => p.slug === slug);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-brand-black text-white flex items-center justify-center flex-col gap-6">
        <h1 className="text-4xl font-black">Project Not Found</h1>
        <button onClick={() => navigate('/')} className="px-6 py-3 bg-brand-accent rounded-full font-bold uppercase tracking-widest text-xs">
          Return Home
        </button>
      </div>
    );
  }

  const Icon = project.icon;

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden selection:bg-brand-accent selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full p-6 md:p-8 z-50 flex justify-between items-center mix-blend-difference">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest hover:text-brand-accent transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" />
          Back
        </button>
        <div className="text-xl font-black tracking-tighter">
          AS<span className="text-brand-accent">.</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/80 to-[#050505]" />
          <div className={`absolute inset-0 bg-gradient-to-br ${project.color} mix-blend-overlay opacity-20`} />
        </motion.div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-24 h-24 mx-auto mb-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl flex items-center justify-center shadow-2xl"
          >
            <Icon className="w-12 h-12 text-brand-accent" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-6 leading-none"
          >
            {project.title.toUpperCase()}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl md:text-2xl text-white/50 font-medium max-w-2xl mx-auto mb-12"
          >
            {project.desc}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap justify-center gap-4"
          >
            <button className="px-8 py-4 bg-brand-accent text-white rounded-full font-bold uppercase tracking-widest text-xs flex items-center gap-3 hover:bg-brand-accent/80 transition-all hover:scale-105">
              <PlayCircle className="w-5 h-5" />
              Live Demo
            </button>
            <button className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-bold uppercase tracking-widest text-xs flex items-center gap-3 hover:bg-white/10 transition-all hover:scale-105 backdrop-blur-md">
              <Github className="w-5 h-5" />
              Source Code
            </button>
          </motion.div>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-32 px-6 relative z-10 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-12"
            >
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-accent mb-4">The Challenge</h3>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6 leading-tight">
                  Building for scale and performance.
                </h2>
                <p className="text-lg text-white/50 leading-relaxed font-light">
                  This project required a deep understanding of modern web architecture. The goal was to create an experience that is not only visually stunning but also incredibly performant under heavy load. By leveraging the latest technologies and optimizing every render cycle, we achieved a seamless user experience.
                </p>
              </div>

              <div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-accent mb-4">Tech Stack</h3>
                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag, i) => (
                    <motion.span 
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-sm font-bold uppercase tracking-widest text-white/80 backdrop-blur-md"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              style={{ perspective: 1000 }}
              className="relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-tr ${project.color} blur-[100px] opacity-20 rounded-full`} />
              <div className="relative rounded-[40px] overflow-hidden border border-white/10 shadow-2xl bg-black/50 backdrop-blur-xl aspect-square flex items-center justify-center p-12">
                <motion.div 
                  animate={{ 
                    y: [0, -20, 0],
                    rotateZ: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 6, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="relative w-full h-full"
                >
                  <img src={project.image} alt="Preview" className="w-full h-full object-cover rounded-2xl shadow-2xl border border-white/5" />
                  
                  {/* Floating UI Elements */}
                  <motion.div 
                    animate={{ y: [-10, 10, -10] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute -right-8 top-1/4 p-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl flex items-center gap-4"
                  >
                    <div className="w-10 h-10 rounded-full bg-brand-accent flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-white/50">Performance</div>
                      <div className="text-lg font-black">99.9%</div>
                    </div>
                  </motion.div>

                  <motion.div 
                    animate={{ y: [10, -10, 10] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute -left-8 bottom-1/4 p-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl flex items-center gap-4"
                  >
                    <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-white/50">Security</div>
                      <div className="text-lg font-black">A+ Grade</div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Next Project Teaser */}
      <section className="py-32 px-6 border-t border-white/5 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30 mb-8">Ready for more?</h3>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-12">
            Let's build something <br/>
            <span className="text-brand-accent">extraordinary.</span>
          </h2>
          <button 
            onClick={() => navigate('/')}
            className="px-12 py-6 bg-white text-black rounded-full font-black uppercase tracking-[0.2em] text-sm hover:scale-105 transition-transform flex items-center gap-4 mx-auto"
          >
            Back to Portfolio
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
