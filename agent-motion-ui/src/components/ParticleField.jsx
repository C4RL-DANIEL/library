import { useEffect, useRef } from 'react';

// Canvas particles that swirl faster as `intensity` (0..1) rises.
export default function ParticleField({ intensity = 0.2, height = 200, count = 140 }) {
  const canvasRef = useRef(null);
  const intensityRef = useRef(intensity);
  intensityRef.current = intensity;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf;

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: 0,
      vy: 0,
      r: 0.6 + Math.random() * 1.6,
      a: Math.random() * Math.PI * 2,
    }));

    const accent = getComputedStyle(canvas).getPropertyValue('--accent').trim() || '#5b5bff';

    const tick = () => {
      const k = intensityRef.current;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.a += 0.02 + k * 0.05;
        p.vx += Math.cos(p.a) * 0.02 * (0.5 + k);
        p.vy += Math.sin(p.a) * 0.02 * (0.5 + k);
        p.vx += (w / 2 - p.x) * 0.00004;
        p.vy += (h / 2 - p.y) * 0.00004;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.x += p.vx * (1 + k * 3);
        p.y += p.vy * (1 + k * 3);
        if (p.x < 0) p.x += w;
        if (p.x > w) p.x -= w;
        if (p.y < 0) p.y += h;
        if (p.y > h) p.y -= h;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (1 + k * 0.6), 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.25 + k * 0.6;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    tick();

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height, display: 'block', borderRadius: 12, background: 'var(--surface)' }}
    />
  );
}
