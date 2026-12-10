import { useEffect, useRef } from 'react';
import { useIsTouchDevice, useReducedMotion } from '../hooks/useReducedMotion';
import { useTheme } from '../hooks/useTheme';

interface MeshNode {
  bx: number;
  by: number;
  bz: number;
  accent: 'cyan' | 'amber' | 'base';
  phase: number;
}

const MESH_NODES: MeshNode[] = Array.from({ length: 24 }, (_, idx) => {
  const col = idx % 6;
  const row = Math.floor(idx / 6);
  return {
    bx: (col - 2.5) / 2.5,
    by: (row - 1.5) / 1.5,
    bz: ((idx * 37) % 10) / 10 - 0.5,
    accent: idx % 5 === 0 ? 'amber' : idx % 3 === 0 ? 'cyan' : 'base',
    phase: idx * 0.55,
  };
});

export function SectionNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const pointerRef = useRef({ x: 0, y: 0 });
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
    let smoothPx = 0;
    let smoothPy = 0;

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
      time += 0.011;
      smoothPx += (pointerRef.current.x - smoothPx) * 0.06;
      smoothPy += (pointerRef.current.y - smoothPy) * 0.06;

      const isDark = themeRef.current === 'dark';
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 600;
      ctx.clearRect(0, 0, w, h);

      const expand = 0.72 + scrollProgressRef.current * 0.45;
      const pts = MESH_NODES.map((n) => {
        const px =
          w * 0.5 +
          n.bx * (w * 0.44 * expand) +
          Math.sin(time + n.phase) * 18 +
          smoothPx * 28 * (n.bz + 0.6);
        const py =
          h * 0.5 +
          n.by * (h * 0.4 * expand) +
          Math.cos(time * 0.9 + n.phase) * 16 +
          smoothPy * 22 * (n.bz + 0.6);
        return { x: px, y: py, accent: n.accent, phase: n.phase };
      });

      // Draw prominent isometric link lattice + traveling pulses
      ctx.lineWidth = 1.25;
      let linkIndex = 0;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 280) {
            linkIndex++;
            const alpha = (1 - dist / 280) * (isDark ? 0.44 : 0.34);
            const isAmber = pts[i].accent === 'amber' || pts[j].accent === 'amber';
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = isAmber
              ? isDark
                ? `rgba(245, 158, 11, ${alpha})`
                : `rgba(217, 119, 6, ${alpha})`
              : isDark
                ? `rgba(46, 196, 255, ${alpha})`
                : `rgba(2, 132, 199, ${alpha})`;
            ctx.stroke();

            if (linkIndex % 5 === 0) {
              const t = (time * 0.55 + linkIndex * 0.23) % 1;
              const px = pts[i].x + (pts[j].x - pts[i].x) * t;
              const py = pts[i].y + (pts[j].y - pts[i].y) * t;
              ctx.beginPath();
              ctx.arc(px, py, 2.5, 0, Math.PI * 2);
              ctx.fillStyle = isAmber
                ? isDark
                  ? 'rgba(253, 224, 71, 0.9)'
                  : 'rgba(217, 119, 6, 0.85)'
                : isDark
                  ? 'rgba(125, 224, 255, 0.9)'
                  : 'rgba(2, 132, 199, 0.85)';
              ctx.fill();
            }
          }
        }
      }

      // Draw luminous diamond/cube nodes
      for (const p of pts) {
        const r = p.accent === 'base' ? 5 : 8;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.PI / 4 + time * 0.15);
        if (p.accent !== 'base') {
          ctx.shadowBlur = 14;
          ctx.shadowColor =
            p.accent === 'amber'
              ? 'rgba(245, 158, 11, 0.55)'
              : 'rgba(46, 196, 255, 0.6)';
        }
        ctx.fillStyle =
          p.accent === 'amber'
            ? isDark
              ? 'rgba(251, 191, 36, 0.82)'
              : 'rgba(217, 119, 6, 0.72)'
            : p.accent === 'cyan'
              ? isDark
                ? 'rgba(56, 208, 255, 0.85)'
                : 'rgba(2, 132, 199, 0.75)'
              : isDark
                ? 'rgba(148, 163, 184, 0.45)'
                : 'rgba(51, 65, 85, 0.35)';
        ctx.fillRect(-r, -r, r * 2, r * 2);
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || isTouch) return;
    const onMove = (e: MouseEvent) => {
      pointerRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reducedMotion, isTouch]);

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
