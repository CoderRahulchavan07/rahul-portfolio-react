import { useState, useEffect, useRef } from 'react';

const Cursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailRef = useRef(null);
  const pos = useRef({ x: -200, y: -200 });
  const ringPos = useRef({ x: -200, y: -200 });
  const trail = useRef([]);
  const [label, setLabel] = useState('');

  useEffect(() => {
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      trail.current.push({ x: e.clientX, y: e.clientY });
      if (trail.current.length > 18) trail.current.shift();
    };

    const onEnter = (e) => setLabel(e.target.dataset.cursor || '');
    const onLeave = () => setLabel('');

    document.querySelectorAll('[data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    window.addEventListener('mousemove', onMove);

    const tc = trailRef.current;
    if (tc) {
      tc.width = window.innerWidth;
      tc.height = window.innerHeight;
      window.addEventListener('resize', () => {
        tc.width = window.innerWidth;
        tc.height = window.innerHeight;
      });
    }
    const tctx = tc?.getContext('2d');

    let raf;
    const animate = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12;

      if (dotRef.current) {
        dotRef.current.style.left = pos.current.x - 4 + 'px';
        dotRef.current.style.top = pos.current.y - 4 + 'px';
      }

      if (ringRef.current) {
        const s = label ? 56 : 36;
        ringRef.current.style.left = ringPos.current.x - s / 2 + 'px';
        ringRef.current.style.top = ringPos.current.y - s / 2 + 'px';
        ringRef.current.style.width = s + 'px';
        ringRef.current.style.height = s + 'px';
        ringRef.current.style.borderColor = label ? '#EC4899' : 'rgba(192,132,252,0.5)';
      }

      if (tctx && tc) {
        tctx.clearRect(0, 0, tc.width, tc.height);
        trail.current.forEach((p, i) => {
          const a = (i / trail.current.length) * 0.35;
          const r = (i / trail.current.length) * 3.5;
          tctx.beginPath();
          tctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          tctx.fillStyle = `rgba(192,132,252,${a})`;
          tctx.fill();
        });
      }

      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
    };
  }, [label]);

  return (
    <>
      <canvas ref={trailRef} style={{ position: 'fixed', inset: 0, zIndex: 9996, pointerEvents: 'none' }} />
      <div ref={dotRef} style={{ position: 'fixed', width: 8, height: 8, background: '#C084FC', borderRadius: '50%', zIndex: 9999, pointerEvents: 'none', mixBlendMode: 'screen', boxShadow: '0 0 10px #C084FC' }} />
      <div ref={ringRef} style={{ position: 'fixed', border: `1.5px solid rgba(192,132,252,0.5)`, borderRadius: '50%', zIndex: 9998, pointerEvents: 'none', transition: 'width 0.3s, height 0.3s, border-color 0.3s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {label && <span style={{ fontSize: 9, color: '#EC4899', fontFamily: 'monospace', letterSpacing: 1, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{label}</span>}
      </div>
    </>
  );
};

export default Cursor;
