import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useTheme } from '../hooks/useTheme';

export function OrbitalFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let time = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(320, Math.floor(rect.width * dpr));
      canvas.height = Math.max(320, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      scrollProgressRef.current = p;
    };

    resize();
    onScroll();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });

    const render = () => {
      time += 0.01;
      const isDark = themeRef.current === 'dark';
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 600;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const expand = 0.8 + scrollProgressRef.current * 0.55;
      const rings = [0.18, 0.28, 0.39, 0.5];

      rings.forEach((factor, idx) => {
        const rx = Math.min(w, h * 1.45) * factor * expand;
        const ry = rx * 0.44;
        const rot = time * (idx % 2 === 0 ? 0.55 : -0.45) + idx * 0.65 + scrollProgressRef.current * 0.7;
        const isAmber = idx % 2 === 1;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        if (idx % 2 === 1) {
          ctx.setLineDash([8, 10]);
        }
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isAmber
          ? isDark
            ? 'rgba(245, 158, 11, 0.42)'
            : 'rgba(217, 119, 6, 0.36)'
          : isDark
            ? 'rgba(46, 196, 255, 0.44)'
            : 'rgba(2, 132, 199, 0.38)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.setLineDash([]);

        // Two opposing luminous orbiting cube nodes per ring
        for (let k = 0; k < 2; k++) {
          const angle = time * (1.25 - idx * 0.16) + idx * 1.8 + k * Math.PI;
          const nx = Math.cos(angle) * rx;
          const ny = Math.sin(angle) * ry;
          ctx.save();
          ctx.shadowBlur = 16;
          ctx.shadowColor = isAmber ? 'rgba(245, 158, 11, 0.75)' : 'rgba(46, 196, 255, 0.8)';
          ctx.fillStyle = isAmber
            ? isDark
              ? 'rgba(251, 191, 36, 0.95)'
              : 'rgba(217, 119, 6, 0.9)'
            : isDark
              ? 'rgba(56, 208, 255, 0.96)'
              : 'rgba(2, 132, 199, 0.92)';
          ctx.fillRect(nx - 5.5, ny - 5.5, 11, 11);
          ctx.restore();
        }
        ctx.restore();
      });

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-90"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
