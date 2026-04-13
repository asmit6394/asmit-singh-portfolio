import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { View } from '@react-three/drei';
import Home from './pages/Home';
import ProjectDemo from './pages/ProjectDemo';

export default function App() {
  return (
    <BrowserRouter>
      <div className="fixed inset-0 pointer-events-none z-0">
        <Canvas eventSource={document.getElementById('root')!} className="pointer-events-none">
          <View.Port />
        </Canvas>
      </div>
      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:slug" element={<ProjectDemo />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
