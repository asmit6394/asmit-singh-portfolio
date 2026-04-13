import { useState, FormEvent, useEffect, useRef } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Scene from "../components/Scene";
import Project3DCard from "../components/Project3DCard";
import AcronymCard from "../components/AcronymCard";
import SkillShowcase from "../components/SkillShowcase";
import HeroPortrait from "../components/HeroPortrait";
import ProjectCarousel from "../components/ProjectCarousel";
import { Mail, ExternalLink } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { projects } from "../data/projects";

const acronym = [
  { letter: "A", word: "Architecting", description: "Designing robust systems with Java and modern frameworks." },
  { letter: "S", word: "Solving", description: "Mastering Data Structures and Algorithms (DSA) for efficiency." },
  { letter: "M", word: "Modernizing", description: "Applying OOPS principles to build scalable software." },
  { letter: "I", word: "Innovating", description: "Creating intuitive UI/UX designs that bridge tech and users." },
  { letter: "T", word: "Transforming", description: "Turning complex logic into seamless digital experiences." }
];

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      if (formData.email.includes('test-error')) {
        setStatus('error');
      } else {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    }, 1500);
  };

  if (status === 'success') {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-12 bg-brand-accent/10 border border-brand-accent/20 rounded-3xl text-center"
      >
        <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center mx-auto mb-6">
          <Mail className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold mb-2 text-white">Message Sent!</h3>
        <p className="text-white/60 mb-8 text-sm max-w-xs mx-auto">Thank you for reaching out. I'll get back to you as soon as possible.</p>
        <button 
          onClick={() => setStatus('idle')}
          className="px-8 py-3 bg-brand-accent text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-brand-accent/80 transition-all"
        >
          Send Another
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-2">Name</label>
          <input 
            required
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl focus:border-brand-accent focus:ring-1 focus:ring-brand-accent focus:outline-none transition-all text-sm placeholder:text-white/20"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-2">Email</label>
          <input 
            required
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl focus:border-brand-accent focus:ring-1 focus:ring-brand-accent focus:outline-none transition-all text-sm placeholder:text-white/20"
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-2">Subject</label>
        <input 
          required
          type="text"
          placeholder="Project Inquiry"
          value={formData.subject}
          onChange={(e) => setFormData({...formData, subject: e.target.value})}
          className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl focus:border-brand-accent focus:ring-1 focus:ring-brand-accent focus:outline-none transition-all text-sm placeholder:text-white/20"
        />
      </div>
      <div className="space-y-2">
        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-2">Message</label>
        <textarea 
          required
          rows={4}
          placeholder="How can I help you?"
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
          className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl focus:border-brand-accent focus:ring-1 focus:ring-brand-accent focus:outline-none transition-all text-sm resize-none placeholder:text-white/20"
        />
      </div>
      
      {status === 'error' && (
        <p className="text-red-400 text-[10px] font-bold uppercase tracking-widest ml-2">Something went wrong. Please try again.</p>
      )}

      <button 
        disabled={status === 'submitting'}
        type="submit"
        className="w-full p-5 bg-brand-accent text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-brand-accent/80 transition-all disabled:opacity-50 flex items-center justify-center gap-2 group"
      >
        {status === 'submitting' ? 'Sending...' : 'Send Message'}
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </form>
  );
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    setLenis(lenisInstance);

    lenisInstance.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenisInstance.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    gsap.registerPlugin(ScrollTrigger);
    
    const sections = document.querySelectorAll('section');
    const triggers: ScrollTrigger[] = [];
    
    sections.forEach(section => {
      const anim = gsap.fromTo(section, 
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
      if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
    });

    return () => {
      triggers.forEach(t => t.kill());
      lenisInstance.destroy();
    };
  }, []);

  const scrollToSection = (id: string) => {
    if (lenis) {
      lenis.scrollTo(`#${id}`, { offset: -100 });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div ref={containerRef} className="relative min-h-screen selection:bg-brand-accent selection:text-white bg-brand-black overflow-x-hidden">
      <Scene />
      
      {/* Navigation */}
      <div className="fixed top-4 md:top-8 left-0 w-full z-50 flex justify-center px-4 pointer-events-none">
        <nav className="pointer-events-auto px-6 py-4 md:px-8 md:py-4 flex items-center gap-8 md:gap-16 bg-[#0a0a0a] border border-white/10 rounded-full shadow-[0_0_40px_rgba(0,0,0,0.8)] text-white">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl md:text-2xl font-bold tracking-tighter"
          >
            AS<span className="text-brand-accent">.</span>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex gap-4 md:gap-8 text-[10px] md:text-xs font-bold uppercase tracking-widest"
          >
            <a href="#work" onClick={(e) => { e.preventDefault(); scrollToSection('work'); }} className="hover:text-brand-accent transition-colors cursor-pointer relative group">
              Work
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-accent transition-all group-hover:w-full" />
            </a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }} className="hover:text-brand-accent transition-colors cursor-pointer relative group">
              Projects
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-accent transition-all group-hover:w-full" />
            </a>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} className="hover:text-brand-accent transition-colors cursor-pointer relative group">
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-accent transition-all group-hover:w-full" />
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="hover:text-brand-accent transition-colors cursor-pointer relative group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-accent transition-all group-hover:w-full" />
            </a>
          </motion.div>
        </nav>
      </div>

      {/* Section 1: Hero */}
      <HeroPortrait />

      {/* Section 2: Acronym & Work */}
      <section id="work" className="relative py-32 md:py-48 px-6 bg-brand-white text-brand-black rounded-[40px] md:rounded-[80px] z-10 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-48">
            <div className="flex items-center gap-4 mb-16">
              <div className="h-px flex-1 bg-black/10" />
              <h3 className="text-[10px] font-black tracking-[0.5em] uppercase text-black/30">The Core Philosophy</h3>
              <div className="h-px flex-1 bg-black/10" />
            </div>
            
            <div className="flex flex-col gap-6 max-w-2xl mx-auto">
              {acronym.map((item, i) => (
                <AcronymCard key={i} item={item} index={i} />
              ))}
            </div>
          </div>

          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-24 gap-12">
            <div className="max-w-xl">
              <h2 className="text-6xl md:text-9xl font-black mb-8 tracking-tighter">WORKS<span className="text-brand-accent">.</span></h2>
              <p className="text-xl text-black/40 leading-relaxed font-medium">
                Pushing the boundaries of digital interaction through code and design. Each project is a step towards the future of the web.
              </p>
            </div>
            
            <div className="flex-1 w-full mt-12 lg:mt-0">
              <SkillShowcase />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              >
                <Project3DCard project={project} index={i} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Projects Carousel */}
      <section id="projects" className="py-32 md:py-48 px-6 bg-brand-black text-brand-white overflow-hidden relative scroll-mt-24">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-none">
              FEATURED <br/>
              <span className="text-stroke">PROJECTS</span>
            </h2>
            <p className="text-xl text-white/40 leading-relaxed font-light max-w-2xl mx-auto">
              A curated selection of my most complex and visually stunning applications. Swipe through to explore.
            </p>
          </div>
          
          <div className="relative w-full flex items-center justify-center">
            <ProjectCarousel />
          </div>
        </div>
      </section>

      {/* Section 4: About & Contact */}
      <section id="about" className="py-32 md:py-48 px-6 bg-[#0a0a0a] text-brand-white overflow-hidden relative scroll-mt-24">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
                ABOUT <span className="text-brand-accent">ME</span>
              </h2>
              <p className="text-lg text-white/60 leading-relaxed font-light">
                I am a passionate developer and designer focused on creating immersive digital experiences. With a strong foundation in both frontend aesthetics and backend architecture, I bridge the gap between form and function.
              </p>
              <p className="text-lg text-white/60 leading-relaxed font-light">
                My approach combines modern technologies like React, WebGL, and Framer Motion with solid software engineering principles to build applications that are not only beautiful but also highly performant and scalable.
              </p>
            </div>

            <div id="contact" className="space-y-16">
              <div>
                <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-none">
                  LET'S <br/>
                  <span className="text-stroke">EVOLVE</span>
                </h2>
                <p className="text-xl text-white/40 leading-relaxed font-light max-w-lg">
                  Innovation is the only constant. I'm looking for partners who want to build the next generation of digital experiences.
                </p>
              </div>
              
              <div className="space-y-8">
                <ContactForm />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <motion.a 
                    href="#" 
                    whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.1)" }}
                    onClick={(e) => {
                      e.preventDefault();
                      alert("CV Download functionality: Please replace this link with your actual PDF URL in App.tsx");
                    }}
                    className="p-8 bg-white/5 border border-white/10 rounded-3xl text-center font-black uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 transition-all"
                  >
                    <ExternalLink className="w-4 h-4 text-brand-accent" />
                    Download CV
                  </motion.a>
                  <motion.a 
                    href="https://www.linkedin.com/in/asmit-singh369" 
                    target="_blank" 
                    rel="noreferrer"
                    whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.1)" }}
                    className="p-8 bg-white/5 border border-white/10 rounded-3xl text-center font-black uppercase tracking-[0.2em] text-[10px] transition-all"
                  >
                    LinkedIn Profile
                  </motion.a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-64 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-white/20 text-[10px] font-black uppercase tracking-[0.4em]">
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 bg-brand-accent rounded-full animate-ping" />
            <p>© 2026 ASMIT SINGH</p>
          </div>
          <div className="flex gap-12">
            <p>Built with React & 3D</p>
            <p>LPU Student</p>
          </div>
        </footer>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .text-stroke {
          -webkit-text-stroke: 1px rgba(255,255,255,0.3);
          color: transparent;
        }
      `}} />
    </div>
  );
}
