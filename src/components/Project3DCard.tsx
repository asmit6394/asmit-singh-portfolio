import { useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useFrame } from '@react-three/fiber';
import { Environment, Float, PresentationControls, ContactShadows, View } from '@react-three/drei';
import { ArrowRight, Code2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';

function Model({ type, isHovered }: { type: string, isHovered: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Base rotation
      meshRef.current.rotation.y += delta * (isHovered ? 1.5 : 0.2);
      meshRef.current.rotation.x += delta * (isHovered ? 0.8 : 0.1);
      
      // Scale animation
      const targetScale = isHovered ? 1.2 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        {type === 'sphere' && <icosahedronGeometry args={[1.2, 2]} />}
        {type === 'torusKnot' && <torusKnotGeometry args={[0.8, 0.25, 128, 32]} />}
        {type === 'torus' && <torusGeometry args={[0.9, 0.35, 32, 64]} />}
        {type === 'octahedron' && <octahedronGeometry args={[1.2, 0]} />}
        
        <meshPhysicalMaterial 
          color={isHovered ? "#3B82F6" : "#111111"} 
          roughness={0.2} 
          metalness={0.8} 
          clearcoat={1} 
          clearcoatRoughness={0.1}
          wireframe={isHovered}
          transparent
          opacity={0.9}
        />
      </mesh>
    </Float>
  );
}

export default function Project3DCard({ project, index }: { project: any, index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "200px" });

  const modelTypes = ['sphere', 'torusKnot', 'torus', 'octahedron'];
  const type = modelTypes[index % modelTypes.length];

  return (
    <div 
      ref={ref}
      className="group relative bg-white p-8 md:p-10 rounded-[40px] border border-black/5 shadow-2xl overflow-hidden min-h-[450px] flex flex-col justify-between transition-all duration-500 hover:shadow-brand-accent/20 hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 rounded-full blur-3xl group-hover:bg-brand-accent/20 transition-all" />
      
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0 opacity-60 group-hover:opacity-100 transition-opacity duration-700 pointer-events-auto cursor-grab active:cursor-grabbing">
        {isInView && (
          <View className="w-full h-full">
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <PresentationControls 
              global 
              rotation={[0, 0.3, 0]} 
              polar={[-0.4, 0.2]} 
              azimuth={[-1, 0.75]}
            >
              <Model type={type} isHovered={isHovered} />
            </PresentationControls>
            <Environment preset="city" />
            <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} far={4} color="#000000" />
          </View>
        )}
      </div>
      
      <div className="relative z-10 pointer-events-none flex flex-col h-full justify-between">
        <div>
          <div className="mb-12 flex justify-between items-start">
            <div className="w-14 h-14 bg-brand-black text-white rounded-2xl flex items-center justify-center group-hover:bg-brand-accent transition-all duration-500 rotate-3 group-hover:rotate-0 shadow-lg">
              {project.icon ? <project.icon className="w-7 h-7" /> : <Code2 className="w-7 h-7" />}
            </div>
            <motion.button 
              onClick={() => navigate(`/project/${project.slug}`)}
              whileHover={{ scale: 1.1, rotate: -10 }}
              whileTap={{ scale: 0.9 }}
              className="p-4 bg-white/80 backdrop-blur-md rounded-full pointer-events-auto cursor-pointer shadow-lg border border-black/5 hover:bg-brand-accent hover:text-white transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
          <div className="bg-white/40 backdrop-blur-sm p-4 rounded-2xl border border-white/50 inline-block mb-4">
            <h3 className="text-2xl md:text-3xl font-black tracking-tight drop-shadow-sm">{project.title}</h3>
          </div>
          <br/>
          <div className="bg-white/40 backdrop-blur-sm p-4 rounded-2xl border border-white/50 inline-block max-w-[90%]">
            <p className="text-black/70 text-sm leading-relaxed font-medium">{project.desc || project.description}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pointer-events-none mt-8">
          {project.tags.map((tag: string, j: number) => (
            <span key={j} className="px-4 py-2 bg-white/60 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest text-black/80 border border-black/10 shadow-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
