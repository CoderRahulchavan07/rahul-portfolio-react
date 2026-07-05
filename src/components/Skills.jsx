import { useState, useEffect, useRef } from 'react';
import { SKILLS } from '../data/portfolioData';

const SkillCard = ({ skill, index, show }) => {
  const [hov, setHov] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      data-cursor="skill"
      style={{
        opacity: show ? 1 : 0,
        transform: show ? 'scale(1) translateY(0)' : 'scale(0.7) translateY(20px)',
        transition: `all 0.5s cubic-bezier(0.34,1.56,0.64,1) ${index * 0.06}s`,
        background: hov ? skill.color + '15' : 'rgba(255,255,255,0.02)',
        border: `1px solid ${hov ? skill.color + '60' : 'rgba(255,255,255,0.07)'}`,
        borderRadius: 16,
        padding: '20px 16px',
        cursor: 'none',
        boxShadow: hov ? `0 0 40px ${skill.color}25, inset 0 0 20px ${skill.color}08` : 'none',
        transition2: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
        position: 'relative',
        overflow: 'hidden',
      }}>
      {hov && <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${skill.color}08 0%, transparent 60%)`, pointerEvents: 'none' }} />}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
        <span style={{ fontSize: 26 }}>{skill.icon}</span>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: 'monospace', fontSize: 9, padding: '2px 8px', borderRadius: 4, background: skill.color + '20', color: skill.color, border: `1px solid ${skill.color}33`, letterSpacing: 1 }}>{skill.tag}</div>
        </div>
      </div>

      <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 4 }}>{skill.name}</div>
      <div style={{ fontFamily: 'monospace', fontSize: 10, color: 'rgba(255,255,255,0.3)', marginBottom: 14, lineHeight: 1.5 }}>{skill.desc}</div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(255,255,255,0.25)' }}>Mastery</span>
        <span style={{ fontFamily: 'monospace', fontSize: 9, color: hov ? skill.color : 'rgba(255,255,255,0.3)' }}>{skill.level}%</span>
      </div>
      <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2 }}>
        <div style={{ height: '100%', width: hov ? `${skill.level}%` : '0%', background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`, borderRadius: 2, transition: 'width 0.8s cubic-bezier(0.4,0,0.2,1)', boxShadow: `0 0 8px ${skill.color}66` }} />
      </div>
    </div>
  );
};

const Skills = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" ref={ref} style={{ padding: '80px 80px', position: 'relative', zIndex: 2, maxWidth: 1200, margin: '0 auto' }}>
      {/* Section Tag */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
        <div style={{ fontFamily: 'monospace', fontSize: 10, color: '#C084FC', letterSpacing: 3, textTransform: 'uppercase' }}>01 / Arsenal</div>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, rgba(192,132,252,0.4), transparent)' }} />
      </div>

      <h2 style={{ fontSize: 'clamp(32px,5vw,56px)', fontWeight: 900, letterSpacing: -2, marginBottom: 10 }}>Tech Stack</h2>
      <p style={{ fontFamily: 'monospace', fontSize: 13, color: 'rgba(255,255,255,0.3)', marginBottom: 44 }}>// Hover any skill card to reveal mastery level</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 10 }}>
        {SKILLS.map((s, i) => <SkillCard key={s.name} skill={s} index={i} show={visible} />)}
      </div>
    </section>
  );
};

export default Skills;
