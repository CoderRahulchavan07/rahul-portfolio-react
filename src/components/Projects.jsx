import { useState, useEffect, useRef, useCallback } from 'react';
import { PROJECTS } from '../data/portfolioData';

const TiltCard = ({ children, style = {} }) => {
  const ref = useRef(null);
  const onMove = useCallback((e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
    const y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
    ref.current.style.transform = `perspective(1000px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateZ(10px)`;
  }, []);
  const onLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
  }, []);
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ transition: 'transform 0.15s ease', transformStyle: 'preserve-3d', ...style }}>
      {children}
    </div>
  );
};

const ProjectCard = ({ proj, index }) => {
  const [hov, setHov] = useState(false);
  const [api, setApi] = useState(false);
  const ref = useRef(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <TiltCard>
      <div ref={ref}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        data-cursor="view"
        style={{
          opacity: vis ? 1 : 0,
          transform: vis ? 'translateY(0)' : 'translateY(50px)',
          transition: `opacity 0.7s ease ${index * 0.15}s, transform 0.7s ease ${index * 0.15}s`,
          background: 'rgba(0,0,0,0.55)',
          border: `1px solid ${hov ? proj.color + '50' : 'rgba(255,255,255,0.07)'}`,
          borderRadius: 22,
          padding: '28px',
          backdropFilter: 'blur(24px)',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'none',
          boxShadow: hov ? `0 30px 70px ${proj.color}20` : '0 4px 20px rgba(0,0,0,0.3)',
          transition2: 'border-color 0.3s, box-shadow 0.3s',
        }}>

        {/* Top glow */}
        <div style={{ position: 'absolute', top: -60, right: -60, width: 180, height: 180, background: `radial-gradient(ellipse, ${proj.color}25, transparent 70%)`, opacity: hov ? 1 : 0, transition: 'opacity 0.4s', pointerEvents: 'none' }} />

        {/* Animated top border */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${proj.color}, transparent)`, opacity: hov ? 1 : 0, transition: 'opacity 0.3s' }} />

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
          <div>
            <div style={{ fontFamily: 'monospace', fontSize: 10, color: proj.color, letterSpacing: 3, marginBottom: 6 }}>PROJECT {proj.num}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#fff', letterSpacing: -0.5, marginBottom: 2 }}>{proj.title}</div>
            <div style={{ fontFamily: 'monospace', fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>{proj.subtitle}</div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ fontSize: 36, fontWeight: 900, lineHeight: 1, background: `linear-gradient(135deg, ${proj.color}, ${proj.color}88)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{proj.metric}</div>
            <div style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(255,255,255,0.25)', letterSpacing: 1 }}>{proj.metricLabel}</div>
          </div>
        </div>

        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', lineHeight: 1.75, marginBottom: 18 }}>{proj.desc}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 18 }}>
          {proj.tags.map((t) => (
            <span key={t} style={{ fontFamily: 'monospace', fontSize: 10, padding: '4px 12px', borderRadius: 100, border: `1px solid ${proj.color}33`, color: proj.color, background: proj.color + '10' }}>{t}</span>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px #10B981' }} />
            <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#34D399' }}>{proj.result}</span>
          </div>
          <button onClick={() => setApi(!api)}
            style={{ background: api ? proj.color + '20' : 'transparent', border: `1px solid ${api ? proj.color + '55' : 'rgba(255,255,255,0.12)'}`, borderRadius: 8, padding: '6px 14px', color: api ? proj.color : 'rgba(255,255,255,0.35)', fontFamily: 'monospace', fontSize: 10, cursor: 'none', transition: 'all 0.25s', letterSpacing: 1 }}>
            {api ? '▼ HIDE API' : '▶ API'}
          </button>
        </div>

        {api && (
          <div style={{ marginTop: 16, background: 'rgba(0,0,0,0.7)', border: `1px solid ${proj.color}22`, borderRadius: 12, padding: '16px 18px', fontFamily: 'monospace', fontSize: 11, color: 'rgba(255,255,255,0.55)', lineHeight: 1.9, whiteSpace: 'pre', animation: 'fadeSlide 0.3s ease', overflowX: 'auto' }}>
            <span style={{ color: proj.color }}>{proj.api.split('\n')[0]}</span>
            {'\n' + proj.api.split('\n').slice(1).join('\n')}
          </div>
        )}
      </div>
    </TiltCard>
  );
};

const Projects = () => (
  <section id="projects" style={{ padding: '80px 80px', position: 'relative', zIndex: 2, maxWidth: 1200, margin: '0 auto' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
      <div style={{ fontFamily: 'monospace', fontSize: 10, color: '#C084FC', letterSpacing: 3, textTransform: 'uppercase' }}>02 / Production</div>
      <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, rgba(192,132,252,0.4), transparent)' }} />
    </div>
    <h2 style={{ fontSize: 'clamp(32px,5vw,56px)', fontWeight: 900, letterSpacing: -2, marginBottom: 10 }}>Real Projects</h2>
    <p style={{ fontFamily: 'monospace', fontSize: 13, color: 'rgba(255,255,255,0.3)', marginBottom: 44 }}>// Click ▶ API to see Spring Boot endpoints</p>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
      {PROJECTS.map((p, i) => <ProjectCard key={p.num} proj={p} index={i} />)}
    </div>
  </section>
);

export default Projects;
