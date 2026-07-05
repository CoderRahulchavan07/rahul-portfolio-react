import { useState, useEffect } from 'react';

const GlitchText = ({ text, style = {} }) => {
  const [glitch, setGlitch] = useState(false);
  useEffect(() => {
    const t = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 150 + Math.random() * 100);
    }, 3000 + Math.random() * 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ position: 'relative', display: 'inline-block', ...style }}>
      {text}
      {glitch && (
        <>
          <span style={{ position: 'absolute', inset: 0, color: '#EF4444', clipPath: 'polygon(0 20%, 100% 20%, 100% 45%, 0 45%)', transform: 'translateX(-4px) skewX(-2deg)', opacity: 0.85, mixBlendMode: 'screen' }}>{text}</span>
          <span style={{ position: 'absolute', inset: 0, color: '#06B6D4', clipPath: 'polygon(0 55%, 100% 55%, 100% 80%, 0 80%)', transform: 'translateX(4px) skewX(2deg)', opacity: 0.85, mixBlendMode: 'screen' }}>{text}</span>
        </>
      )}
    </div>
  );
};

const Signature = ({ trigger }) => {
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (trigger) { setPlay(false); setTimeout(() => setPlay(true), 100); }
  }, [trigger]);

  const dur = 2.5;
  return (
    <div>
      <svg viewBox="0 0 500 140" style={{ width: 'min(420px,80vw)', filter: 'drop-shadow(0 0 20px rgba(192,132,252,0.5))' }}>
        <defs>
          <linearGradient id="sg1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="50%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
          <filter id="glow2">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <path d="M 30 100 L 30 20 Q 30 15 35 15 L 65 15 Q 90 15 90 40 Q 90 58 70 62 L 95 100" stroke="url(#sg1)" strokeWidth="4" fill="none" strokeLinecap="round" filter="url(#glow2)"
          strokeDasharray="300" strokeDashoffset={play ? '0' : '300'} style={{ transition: play ? `stroke-dashoffset ${dur}s cubic-bezier(0.4,0,0.2,1)` : 'none' }} />
        <path d="M 115 70 Q 115 45 130 45 Q 150 45 150 65 L 150 100 Q 150 80 135 80 Q 115 80 115 95 Q 115 108 135 108 Q 152 108 152 95" stroke="url(#sg1)" strokeWidth="4" fill="none" strokeLinecap="round" filter="url(#glow2)"
          strokeDasharray="250" strokeDashoffset={play ? '0' : '250'} style={{ transition: play ? `stroke-dashoffset ${dur}s cubic-bezier(0.4,0,0.2,1) 0.3s` : 'none' }} />
        <path d="M 170 15 L 170 100 M 170 60 Q 185 42 200 42 Q 220 42 220 62 L 220 100" stroke="url(#sg1)" strokeWidth="4" fill="none" strokeLinecap="round" filter="url(#glow2)"
          strokeDasharray="250" strokeDashoffset={play ? '0' : '250'} style={{ transition: play ? `stroke-dashoffset ${dur}s cubic-bezier(0.4,0,0.2,1) 0.5s` : 'none' }} />
        <path d="M 240 45 L 240 82 Q 240 108 258 108 Q 278 108 278 88 L 278 45" stroke="url(#sg1)" strokeWidth="4" fill="none" strokeLinecap="round" filter="url(#glow2)"
          strokeDasharray="200" strokeDashoffset={play ? '0' : '200'} style={{ transition: play ? `stroke-dashoffset ${dur}s cubic-bezier(0.4,0,0.2,1) 0.7s` : 'none' }} />
        <path d="M 295 15 L 295 100" stroke="url(#sg1)" strokeWidth="4" fill="none" strokeLinecap="round" filter="url(#glow2)"
          strokeDasharray="100" strokeDashoffset={play ? '0' : '100'} style={{ transition: play ? `stroke-dashoffset ${dur}s cubic-bezier(0.4,0,0.2,1) 0.9s` : 'none' }} />
        <path d="M 15 125 Q 100 140 250 130 Q 380 120 490 135" stroke="url(#sg1)" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.7"
          strokeDasharray="600" strokeDashoffset={play ? '0' : '600'} style={{ transition: play ? `stroke-dashoffset ${dur}s cubic-bezier(0.4,0,0.2,1) 1.2s` : 'none' }} />
        <circle cx="495" cy="133" r="5" fill="#10B981"
          opacity={play ? 1 : 0} style={{ transition: play ? 'opacity 0.4s ease 2.2s' : 'none', filter: 'drop-shadow(0 0 8px #10B981)' }} />
      </svg>
      <div style={{ fontFamily: 'monospace', fontSize: 11, color: 'rgba(255,255,255,0.25)', letterSpacing: 5, textTransform: 'uppercase', textAlign: 'center', marginTop: 6, opacity: play ? 1 : 0, transform: play ? 'translateY(0)' : 'translateY(8px)', transition: play ? 'all 0.6s ease 2s' : 'none' }}>
        Java Backend Developer
      </div>
    </div>
  );
};

const Terminal = () => {
  const lines = [
    { t: 0, cmd: true, text: '$ java -jar rahul-chavan.jar --init' },
    { t: 600, text: '▸ Name: Rahul Gorakh Chavan', c: '#C084FC' },
    { t: 1000, text: '▸ Role: Java Backend Developer', c: '#34D399' },
    { t: 1400, text: '▸ Experience: 1.4 years production', c: '#60A5FA' },
    { t: 1900, cmd: true, text: '$ git log --oneline' },
    { t: 2400, text: 'a7f3c1e  fix: @Transactional rollback AdminAPI', c: '#FBBF24' },
    { t: 2700, text: 'b2e8d4f  perf: MySQL 8.2s→0.04s composite index', c: '#34D399' },
    { t: 3000, text: 'c9f1a3b  feat: @RequiresModule zero breaches', c: '#60A5FA' },
    { t: 3500, cmd: true, text: '$ echo $AVAILABILITY' },
    { t: 3900, text: '🟢 OPEN_TO_WORK · IMMEDIATE_JOINER', c: '#34D399' },
    { t: 4200, text: '📍 Pune | Mumbai | Bangalore | Remote', c: '#60A5FA' },
  ];
  const [shown, setShown] = useState([]);
  useEffect(() => { lines.forEach((l, i) => setTimeout(() => setShown((v) => [...v, i]), l.t)); }, []);

  return (
    <div style={{ background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, overflow: 'hidden', backdropFilter: 'blur(24px)', boxShadow: '0 0 60px rgba(124,58,237,0.15)' }}>
      <div style={{ background: 'rgba(255,255,255,0.04)', padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        {['#EF4444', '#F59E0B', '#10B981'].map((c, i) => <div key={i} style={{ width: 12, height: 12, borderRadius: '50%', background: c, boxShadow: `0 0 6px ${c}66` }} />)}
        <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'rgba(255,255,255,0.2)', marginLeft: 8 }}>rahul@portfolio ~ java</span>
        <div style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px #10B981' }} />
      </div>
      <div style={{ padding: '22px 26px', minHeight: 300, fontFamily: 'monospace', fontSize: 12.5, lineHeight: 2.1 }}>
        {lines.map((l, i) => shown.includes(i) && (
          <div key={i} style={{ display: 'flex', gap: 8, animation: 'fadeSlide 0.3s ease' }}>
            <span style={{ color: l.cmd ? '#34D399' : l.c || '#94A3B8' }}>{l.text}</span>
          </div>
        ))}
        {shown.length >= lines.length && (
          <div style={{ display: 'flex', gap: 8 }}>
            <span style={{ color: '#34D399' }}>$</span>
            <span style={{ width: 9, height: 16, background: '#C084FC', display: 'inline-block', animation: 'blink 1s infinite', marginTop: 4, boxShadow: '0 0 8px #C084FC' }} />
          </div>
        )}
      </div>
    </div>
  );
};

const Hero = () => {
  const [sigTrigger, setSigTrigger] = useState(false);
  useEffect(() => { setTimeout(() => setSigTrigger(true), 500); }, []);

  const stats = [
    { n: '1.4+', l: 'Years', c: '#C084FC' },
    { n: '200x', l: 'MySQL', c: '#34D399' },
    { n: '50k+', l: 'Records', c: '#FBBF24' },
    { n: '0', l: 'Breaches', c: '#06B6D4' },
  ];

  return (
    <section id="about" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '100px 80px 60px', position: 'relative', zIndex: 2, maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 80, alignItems: 'center', width: '100%' }}>

        {/* LEFT */}
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: 100, padding: '8px 20px', marginBottom: 36 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 0 3px rgba(16,185,129,0.2), 0 0 12px #10B981', animation: 'shimmer 2s ease infinite' }} />
            <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#34D399', letterSpacing: 2, textTransform: 'uppercase' }}>Open to Work · Immediate Joiner</span>
          </div>

          <div style={{ marginBottom: 20 }}>
            <GlitchText text="RAHUL" style={{ fontSize: 'clamp(60px,10vw,100px)', fontWeight: 900, letterSpacing: -4, lineHeight: 0.88, display: 'block', background: 'linear-gradient(135deg, #fff 35%, rgba(192,132,252,0.75))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }} />
            <GlitchText text="CHAVAN" style={{ fontSize: 'clamp(60px,10vw,100px)', fontWeight: 900, letterSpacing: -4, lineHeight: 0.88, display: 'block', background: 'linear-gradient(135deg, rgba(192,132,252,0.95), rgba(6,182,212,0.85))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }} />
          </div>

          <div style={{ marginBottom: 28 }}>
            <Signature trigger={sigTrigger} />
          </div>

          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.38)', lineHeight: 2, marginBottom: 36, maxWidth: 460 }}>
            Self-taught Java Backend Developer from <span style={{ color: '#C084FC', fontWeight: 600 }}>Pandharpur</span>. YouTube tutorials → Production systems handling <span style={{ color: '#fff', fontWeight: 600 }}>50,000+ records</span>. My mother's sacrifice fuels every line of code. 🙏
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 40 }}>
            {stats.map((s) => (
              <div key={s.l} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: '16px 12px', textAlign: 'center' }}>
                <div style={{ fontSize: 'clamp(22px,3vw,32px)', fontWeight: 900, color: s.c, lineHeight: 1, textShadow: `0 0 20px ${s.c}66` }}>{s.n}</div>
                <div style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(255,255,255,0.25)', letterSpacing: 2, textTransform: 'uppercase', marginTop: 6 }}>{s.l}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {[
              { label: '📩 Hire Me', href: 'mailto:Rahulg.chavan07@gmail.com', bg: 'linear-gradient(135deg,#7C3AED,#4F46E5)', shadow: '0 0 40px rgba(124,58,237,0.45)', color: '#fff' },
              { label: '📞 9172789004', href: 'tel:9172789004', bg: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)', color: '#34D399' },
              { label: '💼 LinkedIn', href: 'https://linkedin.com/in/rahul-chavan', bg: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.25)', color: '#60A5FA' },
            ].map((b) => (
              <a key={b.label} href={b.href} target="_blank" rel="noreferrer" data-cursor="go"
                style={{ borderRadius: 11, padding: '13px 24px', fontFamily: 'monospace', fontSize: 13, fontWeight: 700, textDecoration: 'none', letterSpacing: 0.5, transition: 'all 0.25s', background: b.bg, boxShadow: b.shadow, border: b.border || 'none', color: b.color }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}>
                {b.label}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT — Terminal */}
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', inset: -30, background: 'radial-gradient(ellipse, rgba(124,58,237,0.12), transparent 70%)', pointerEvents: 'none' }} />
          <Terminal />
        </div>
      </div>
    </section>
  );
};

export default Hero;
