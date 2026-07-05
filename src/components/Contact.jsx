import { useRef, useCallback } from 'react';
import { CONTACT } from '../data/portfolioData';

const TiltCard = ({ children, style = {} }) => {
  const ref = useRef(null);
  const onMove = useCallback((e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
    const y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
    ref.current.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateZ(10px)`;
  }, []);
  const onLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateZ(0)';
  }, []);
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ transition: 'transform 0.15s ease', ...style }}>
      {children}
    </div>
  );
};

const Contact = () => (
  <>
    {/* Contact Section */}
    <section id="contact" style={{ padding: '80px 80px 120px', position: 'relative', zIndex: 2, maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
      <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)', width: 500, height: 400, background: 'radial-gradient(ellipse, rgba(124,58,237,0.12), transparent 65%)', pointerEvents: 'none' }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12, justifyContent: 'center' }}>
        <div style={{ fontFamily: 'monospace', fontSize: 10, color: '#C084FC', letterSpacing: 3, textTransform: 'uppercase' }}>05 / Connect</div>
      </div>

      <h2 style={{ fontSize: 'clamp(48px,9vw,88px)', fontWeight: 900, letterSpacing: -4, lineHeight: 0.95, marginBottom: 18, position: 'relative' }}>
        <span style={{ background: 'linear-gradient(135deg,#fff,rgba(192,132,252,0.8))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Let's</span><br />
        <span style={{ background: 'linear-gradient(135deg,#C084FC,#06B6D4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Build.</span>
      </h2>

      <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.35)', lineHeight: 1.9, marginBottom: 48, position: 'relative' }}>
        1.4 years real production experience. Self-taught. Immediate Joiner.<br />
        <span style={{ color: '#C084FC' }}>Pune · Mumbai · Bangalore · Remote</span>
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 36, maxWidth: 560, margin: '0 auto 36px' }}>
        {CONTACT.map((c) => (
          <TiltCard key={c.label}>
            <a href={c.href} target="_blank" rel="noreferrer" data-cursor="open"
              style={{ display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '18px 22px', textDecoration: 'none', textAlign: 'left', backdropFilter: 'blur(20px)', transition: 'all 0.3s' }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = c.color + '44'; e.currentTarget.style.boxShadow = `0 20px 50px ${c.color}15`; e.currentTarget.style.transform = 'translateY(-4px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}>
              <span style={{ fontSize: 24, flexShrink: 0 }}>{c.icon}</span>
              <div>
                <div style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(255,255,255,0.25)', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 3 }}>{c.label}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>{c.value}</div>
              </div>
            </a>
          </TiltCard>
        ))}
      </div>

      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: 100, padding: '14px 30px', fontFamily: 'monospace', fontSize: 12, color: '#34D399', letterSpacing: 1, position: 'relative' }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 12px #10B981, 0 0 0 4px rgba(16,185,129,0.15)', animation: 'shimmer 2s ease infinite' }} />
        Available Now · 15 Days Notice · Immediate Joiner
      </div>
    </section>

    {/* Footer */}
    <footer style={{ padding: '24px 80px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'monospace', fontSize: 11, color: 'rgba(255,255,255,0.18)', position: 'relative', zIndex: 2 }}>
      <span><span style={{ color: '#C084FC' }}>Rahul Chavan</span> · Java Backend Developer · Self Taught · 2025</span>
      <span>📍 Pandharpur → <span style={{ color: '#34D399' }}>Anywhere</span></span>
    </footer>
  </>
);

export default Contact;
