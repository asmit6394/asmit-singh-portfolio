import { Code2, PenTool, Layers, Wrench } from 'lucide-react';

export const projects = [
  { 
    id: 1, 
    slug: "programming", 
    title: "Programming", 
    desc: "Building robust logic and scalable architectures across various paradigms.", 
    tags: ["Java", "TypeScript", "Python", "C++"], 
    icon: Code2, 
    color: "from-blue-500/80 to-cyan-500/80", 
    border: "border-cyan-500/30", 
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    id: 2, 
    slug: "design", 
    title: "Design", 
    desc: "Crafting intuitive, accessible, and immersive user experiences.", 
    tags: ["UI/UX", "Figma", "Motion", "Tailwind"], 
    icon: PenTool, 
    color: "from-purple-500/80 to-pink-500/80", 
    border: "border-pink-500/30", 
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    id: 3, 
    slug: "core", 
    title: "Core", 
    desc: "Mastering fundamental computer science principles and algorithms.", 
    tags: ["DSA", "OOP", "System Design"], 
    icon: Layers, 
    color: "from-emerald-500/80 to-green-500/80", 
    border: "border-emerald-500/30", 
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    id: 4, 
    slug: "tools", 
    title: "Tools", 
    desc: "Leveraging modern ecosystems for efficient and reliable development.", 
    tags: ["Git", "Docker", "React", "Node.js"], 
    icon: Wrench, 
    color: "from-orange-500/80 to-red-500/80", 
    border: "border-orange-500/30", 
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop" 
  }
];
