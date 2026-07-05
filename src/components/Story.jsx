import { useState, useEffect, useRef, useCallback } from 'react';
import { STORY, ROADMAP } from '../data/portfolioData';

const TiltCard = ({ children, style = {} }) => {
  const ref = useRef(null);
  const onMove = useCallback((e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
    const y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
    ref.current.style.transform = `perspective(1000px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) translateZ(10px)`;
  }, []);
  const onLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
  }, []);
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ transition: 'transform 0.15s ease', ...style }}>
      {children}
    </div>
  );
};

const TimelineItem = ({ item, i }) => {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  const left = i % 2 === 0;

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} style={{
      display: 'flex',
      justifyContent: left ? 'flex-end' : 'flex-start',
      [left ? 'paddingRight' : 'paddingLeft']: 'calc(50% + 30px)',
      marginBottom: 36,
      opacity: vis ? 1 : 0,
      transform: vis ? 'translateX(0)' : `translateX(${left ? '-40px' : '40px'})`,
      transition: `all 0.65s cubic-bezier(0.4,0,0.2,1) ${i * 0.1}s`,
    }}>
      <TiltCard>
        <div style={{ background: 'rgba(0,0,0,0.55)', border: `1px solid ${item.color}33`, borderRadius: 16, padding: '20px 22px', maxWidth: 280, backdropFilter: 'blur(20px)', position: 'relative', boxShadow: `0 0 30px ${item.color}10` }}>
          <div style={{ position: 'absolute', top: '50%', [left ? 'right' : 'left']: -30, width: 24, height: 1, background: `linear-gradient(${left ? 'to left' : 'to right'}, transparent, ${item.color}55)` }} />
          <div style={{ position: 'absolute', top: '50%', [left ? 'right' : 'left']: -7, width: 10, height: 10, borderRadius: '50%', background: item.color, boxShadow: `0 0 16px ${item.color}`, transform: 'translateY(-50%)' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <span style={{ fontSize: 22 }}>{item.icon}</span>
            <div>
              <div style={{ fontFamily: 'monospace', fontSize: 10, color: item.color, letterSpacing: 2 }}>{item.year}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>{item.title}</div>
            </div>
          </div>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', lineHeight: 1.65 }}>{item.desc}</p>
        </div>
      </TiltCard>
    </div>
  );
};

const RoadmapItem = ({ item, index }) => {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  const statusColors = { 'IN PROGRESS': '#C084FC', 'NEXT UP': '#FBBF24', 'PLANNED': '#64748B', 'FUTURE': '#475569' };

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ display: 'flex', gap: 20, alignItems: 'flex-start', opacity: vis ? 1 : 0, transform: vis ? 'translateX(0)' : 'translateX(-20px)', transition: `all 0.5s ease ${index * 0.08}s` }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        <div style={{ width: 44, height: 44, borderRadius: '50%', background: item.color + '18', border: `2px solid ${item.color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{item.icon}</div>
        {index < ROADMAP.length - 1 && <div style={{ width: 1, flex: 1, background: 'rgba(255,255,255,0.06)', marginTop: 6, minHeight: 24 }} />}
      </div>
      <div style={{ flex: 1, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: '16px 20px', marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, flexWrap: 'wrap', gap: 8 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>{item.title}</div>
          <span style={{ fontFamily: 'monospace', fontSize: 9, padding: '3px 10px', borderRadius: 4, background: statusColors[item.status] + '18', color: statusColors[item.status], border: `1px solid ${statusColors[item.status]}33`, letterSpacing: 1 }}>{item.status}</span>
        </div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', lineHeight: 1.6, marginBottom: item.progress > 0 ? 10 : 0 }}>{item.desc}</div>
        {item.progress > 0 && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(255,255,255,0.25)' }}>Progress</span>
              <span style={{ fontFamily: 'monospace', fontSize: 9, color: item.color }}>{item.progress}%</span>
            </div>
            <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2 }}>
              <div style={{ height: '100%', width: `${item.progress}%`, background: `linear-gradient(90deg, ${item.color}, ${item.color}88)`, borderRadius: 2 }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Story = () => (
  <>
    {/* Story Section */}
    <section id="story" style={{ padding: '80px 80px', position: 'relative', zIndex: 2, maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
        <div style={{ fontFamily: 'monospace', fontSize: 10, color: '#C084FC', letterSpacing: 3, textTransform: 'uppercase' }}>03 / Origin</div>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, rgba(192,132,252,0.4), transparent)' }} />
      </div>
      <h2 style={{ fontSize: 'clamp(32px,5vw,56px)', fontWeight: 900, letterSpacing: -2, marginBottom: 10 }}>My Journey</h2>
      <p style={{ fontFamily: 'monospace', fontSize: 13, color: 'rgba(255,255,255,0.3)', marginBottom: 60 }}>// YouTube → Self-taught → Production</p>

      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, background: 'linear-gradient(180deg, transparent, rgba(192,132,252,0.3) 10%, rgba(6,182,212,0.3) 90%, transparent)', transform: 'translateX(-50%)' }} />
        {STORY.map((item, i) => <TimelineItem key={item.year} item={item} i={i} />)}
      </div>

      {/* Mother Quote */}
      <TiltCard>
        <div style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(192,132,252,0.2)', borderRadius: 20, padding: '32px 36px', maxWidth: 620, margin: '20px auto 0', textAlign: 'center', backdropFilter: 'blur(24px)', boxShadow: '0 0 60px rgba(124,58,237,0.1)' }}>
          <div style={{ fontSize: 36, marginBottom: 14 }}>🙏</div>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.7)', lineHeight: 1.85, fontStyle: 'italic', marginBottom: 16 }}>
            "My mother still works today to keep our family going. Every line of code I write is for her."
          </p>
          <div style={{ fontFamily: 'monospace', fontSize: 11, color: '#C084FC', letterSpacing: 3 }}>— RAHUL CHAVAN</div>
        </div>
      </TiltCard>
    </section>

    {/* Roadmap Section */}
    <section id="roadmap" style={{ padding: '80px 80px', position: 'relative', zIndex: 2, maxWidth: 800, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
        <div style={{ fontFamily: 'monospace', fontSize: 10, color: '#C084FC', letterSpacing: 3, textTransform: 'uppercase' }}>04 / Growth</div>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, rgba(192,132,252,0.4), transparent)' }} />
      </div>
      <h2 style={{ fontSize: 'clamp(32px,5vw,56px)', fontWeight: 900, letterSpacing: -2, marginBottom: 48 }}>Learning Roadmap</h2>
      <div>{ROADMAP.map((item, i) => <RoadmapItem key={item.title} item={item} index={i} />)}</div>
    </section>
  </>
);

export default Story;
