import { useEffect, useRef } from 'react';

const Particles = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext('2d');
    let W = (c.width = window.innerWidth);
    let H = (c.height = window.innerHeight);
    let mouse = { x: W / 2, y: H / 2 };

    window.addEventListener('resize', () => {
      W = c.width = window.innerWidth;
      H = c.height = window.innerHeight;
    });
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    class Ember {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * W;
        this.y = H + 20;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = -(Math.random() * 2.5 + 0.5);
        this.size = Math.random() * 2 + 0.3;
        this.life = 1;
        this.decay = Math.random() * 0.006 + 0.002;
        this.hue = Math.random() * 25;
      }
      update() {
        this.x += this.vx + Math.sin(Date.now() * 0.0008 + this.x * 0.01) * 0.4;
        this.y += this.vy;
        this.life -= this.decay;
        if (this.life <= 0) this.reset();
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.life * 0.7;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${this.hue}, 100%, ${50 + this.life * 25}%)`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = `hsl(${this.hue}, 100%, 60%)`;
        ctx.fill();
        ctx.restore();
      }
    }

    class FParticle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.25;
        this.vy = (Math.random() - 0.5) * 0.25;
        this.size = Math.random() * 1.4 + 0.2;
        this.life = Math.random();
        this.spd = Math.random() * 0.005 + 0.002;
        this.isRed = Math.random() < 0.45;
      }
      update() {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 130) { this.vx += dx * 0.000025; this.vy += dy * 0.000025; }
        this.vx *= 0.99; this.vy *= 0.99;
        this.x += this.vx; this.y += this.vy;
        this.life += this.spd;
        if (this.life > 1 || this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
      }
      draw() {
        const a = Math.sin(this.life * Math.PI) * 0.55;
        ctx.save();
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.isRed ? `rgba(220,40,40,${a})` : `rgba(255,255,255,${a * 0.35})`;
        ctx.fill();
        ctx.restore();
      }
    }

    const embers = Array.from({ length: 80 }, () => new Ember());
    const fparts = Array.from({ length: 120 }, () => new FParticle());

    function drawConnections() {
      for (let i = 0; i < fparts.length; i += 2) {
        for (let j = i + 2; j < fparts.length; j += 2) {
          const dx = fparts[i].x - fparts[j].x;
          const dy = fparts[i].y - fparts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 80) {
            ctx.beginPath();
            ctx.moveTo(fparts[i].x, fparts[i].y);
            ctx.lineTo(fparts[j].x, fparts[j].y);
            ctx.strokeStyle = `rgba(139,92,246,${(1 - d / 80) * 0.12})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }
      }
    }

    function drawBackground() {
      const t = Date.now() * 0.0004;
      const grd = ctx.createRadialGradient(W * 0.5 + Math.sin(t) * 60, H * 0.65 + Math.cos(t * 0.7) * 40, 0, W * 0.5, H * 0.5, H);
      grd.addColorStop(0, 'rgba(70, 5, 5, 0.98)');
      grd.addColorStop(0.25, 'rgba(35, 2, 2, 0.99)');
      grd.addColorStop(0.6, 'rgba(8, 0, 0, 1)');
      grd.addColorStop(1, 'rgba(0, 0, 0, 1)');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, H);

      const lGrd = ctx.createRadialGradient(-60, H * 0.5, 0, -60, H * 0.5, W * 0.5);
      lGrd.addColorStop(0, `rgba(200,20,20,${0.18 + Math.sin(t) * 0.05})`);
      lGrd.addColorStop(1, 'transparent');
      ctx.fillStyle = lGrd;
      ctx.fillRect(0, 0, W, H);

      const bGrd = ctx.createRadialGradient(W * 0.5, H + 80, 0, W * 0.5, H + 80, H * 0.75);
      bGrd.addColorStop(0, `rgba(220,30,30,${0.28 + Math.sin(t * 1.3) * 0.06})`);
      bGrd.addColorStop(1, 'transparent');
      ctx.fillStyle = bGrd;
      ctx.fillRect(0, 0, W, H);
    }

    let raf;
    const loop = () => {
      ctx.clearRect(0, 0, W, H);
      drawBackground();
      drawConnections();
      fparts.forEach((p) => { p.update(); p.draw(); });
      embers.forEach((e) => { e.update(); e.draw(); });
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }} />;
};

export default Particles;
