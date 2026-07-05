import Cursor from './components/Cursor';
import Particles from './components/Particles';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Story from './components/Story';
import Contact from './components/Contact';

function App() {
  return (
    <div style={{ position: 'relative', background: '#03000a', minHeight: '100vh' }}>

      {/* Fixed Background Layers */}
      <Particles />

      {/* Mesh Gradients */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 80% 70% at 10% 10%, rgba(124,58,237,0.18) 0%, transparent 50%),
          radial-gradient(ellipse 60% 50% at 90% 90%, rgba(6,182,212,0.12) 0%, transparent 50%),
          radial-gradient(ellipse 50% 60% at 50% 40%, rgba(16,185,129,0.06) 0%, transparent 60%)
        `
      }} />

      {/* Scanlines */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px)',
        opacity: 0.6
      }} />

      {/* Moving Scanline */}
      <div style={{
        position: 'fixed', left: 0, right: 0,
        height: 120,
        background: 'linear-gradient(180deg, transparent, rgba(192,132,252,0.015), transparent)',
        zIndex: 1, pointerEvents: 'none',
        animation: 'scanline 8s linear infinite'
      }} />

      {/* Custom Cursor */}
      <Cursor />

      {/* Navigation */}
      <Navbar />

      {/* Page Sections */}
      <main style={{ position: 'relative', zIndex: 2 }}>
        <Hero />
        <Skills />
        <Projects />
        <Story />
        <Contact />
      </main>

    </div>
  );
}

export default App;
