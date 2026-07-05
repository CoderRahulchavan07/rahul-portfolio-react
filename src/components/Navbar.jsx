import { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['About', 'Skills', 'Projects', 'Story', 'Contact'];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '16px 60px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      background: scrolled ? 'rgba(3,0,8,0.95)' : 'rgba(3,0,8,0.8)',
      backdropFilter: 'blur(24px)',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      transition: 'background 0.3s',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ position: 'relative', width: 28, height: 28 }}>
          <div style={{ position: 'absolute', inset: 0, border: '1px solid rgba(192,132,252,0.4)', borderRadius: '50%', animation: 'spin 8s linear infinite' }} />
          <div style={{ position: 'absolute', inset: 4, border: '1px solid rgba(6,182,212,0.3)', borderRadius: '50%', animation: 'spin 5s linear infinite reverse' }} />
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 6, height: 6, borderRadius: '50%', background: '#C084FC', boxShadow: '0 0 8px #C084FC' }} />
        </div>
        <span style={{ fontFamily: 'monospace', fontSize: 14, fontWeight: 700 }}>
          <span style={{ color: '#C084FC' }}>rahul</span>
          <span style={{ color: 'rgba(255,255,255,0.15)' }}>.</span>
          <span style={{ color: '#34D399' }}>java</span>
        </span>
      </div>

      {/* Nav Links */}
      <div style={{ display: 'flex', gap: 36 }}>
        {links.map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} data-cursor={l}
            style={{ fontFamily: 'monospace', fontSize: 11, color: 'rgba(255,255,255,0.3)', textDecoration: 'none', letterSpacing: '1.5px', textTransform: 'uppercase', transition: 'color 0.2s' }}
            onMouseEnter={(e) => { e.target.style.color = '#C084FC'; }}
            onMouseLeave={(e) => { e.target.style.color = 'rgba(255,255,255,0.3)'; }}>
            {l}
          </a>
        ))}
      </div>

      {/* CTA */}
      <a href="mailto:Rahulg.chavan07@gmail.com" data-cursor="HIRE"
        style={{ background: 'linear-gradient(135deg,#7C3AED,#4F46E5)', border: 'none', borderRadius: 9, padding: '9px 24px', color: '#fff', fontFamily: 'monospace', fontSize: 12, fontWeight: 700, textDecoration: 'none', boxShadow: '0 0 28px rgba(124,58,237,0.45)', letterSpacing: 1 }}>
        HIRE ME →
      </a>
    </nav>
  );
};

export default Navbar;
