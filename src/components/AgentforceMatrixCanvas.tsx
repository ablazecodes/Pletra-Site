import { useEffect, useRef } from 'react';
import { useIsTouchDevice, useReducedMotion } from '../hooks/useReducedMotion';
import { useTheme } from '../hooks/useTheme';

interface PulseNode {
  xFrac: number;
  yFrac: number;
  layer: number;
  accent: 'cyan' | 'amber';
  phase: number;
}

const FLOW_NODES: PulseNode[] = [
  // Left ingress layer
  { xFrac: 0.08, yFrac: 0.18, layer: 0, accent: 'cyan', phase: 0.2 },
  { xFrac: 0.1, yFrac: 0.5, layer: 0, accent: 'amber', phase: 1.4 },
  { xFrac: 0.09, yFrac: 0.82, layer: 0, accent: 'cyan', phase: 2.3 },
  // Grounding & Data 360 layer
  { xFrac: 0.32, yFrac: 0.14, layer: 1, accent: 'cyan', phase: 0.8 },
  { xFrac: 0.35, yFrac: 0.38, layer: 1, accent: 'cyan', phase: 1.9 },
  { xFrac: 0.33, yFrac: 0.65, layer: 1, accent: 'amber', phase: 2.8 },
  { xFrac: 0.31, yFrac: 0.88, layer: 1, accent: 'cyan', phase: 3.6 },
  // Reasoning & Guardrails layer
  { xFrac: 0.65, yFrac: 0.16, layer: 2, accent: 'amber', phase: 1.1 },
  { xFrac: 0.68, yFrac: 0.42, layer: 2, accent: 'cyan', phase: 2.2 },
  { xFrac: 0.64, yFrac: 0.72, layer: 2, accent: 'cyan', phase: 3.1 },
  { xFrac: 0.67, yFrac: 0.9, layer: 2, accent: 'amber', phase: 4.0 },
  // Output & Handoff layer
  { xFrac: 0.91, yFrac: 0.22, layer: 3, accent: 'cyan', phase: 1.6 },
  { xFrac: 0.92, yFrac: 0.52, layer: 3, accent: 'amber', phase: 2.7 },
  { xFrac: 0.9, yFrac: 0.8, layer: 3, accent: 'cyan', phase: 3.8 },
];

const EDGES: [number, number][] = [
  [0, 3], [0, 4],
  [1, 4], [1, 5],
  [2, 5], [2, 6],
  [3, 7], [3, 8],
  [4, 7], [4, 8], [4, 9],
  [5, 8], [5, 9], [5, 10],
  [6, 9], [6, 10],
  [7, 11], [7, 12],
  [8, 11], [8, 12],
  [9, 12], [9, 13],
  [10, 13],
];

export function AgentforceMatrixCanvas({ activeStage }: { activeStage: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const activeStageRef = useRef(activeStage);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    activeStageRef.current = activeStage;
  }, [activeStage]);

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
      time += 0.015;
      smoothPx += (pointerRef.current.x - smoothPx) * 0.07;
      smoothPy += (pointerRef.current.y - smoothPy) * 0.07;

      const isDark = themeRef.current === 'dark';
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 700;
      ctx.clearRect(0, 0, w, h);

      const stage = activeStageRef.current;
      const scrollShift = (scrollProgressRef.current - 0.5) * 44;

      const pts = FLOW_NODES.map((n) => {
        const driftX = Math.sin(time * 0.8 + n.phase) * 14 + smoothPx * (14 + n.layer * 6);
        const driftY = Math.cos(time * 0.9 + n.phase) * 14 + smoothPy * (10 + n.layer * 5) + scrollShift * (0.4 + n.layer * 0.15);
        return {
          x: n.xFrac * w + driftX,
          y: n.yFrac * h + driftY,
          layer: n.layer,
          accent: n.accent,
          active: n.layer === stage,
        };
      });

      // Architectural isometric grid lines across background
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(46, 196, 255, 0.09)' : 'rgba(2, 132, 199, 0.09)';
      ctx.lineWidth = 1;
      const step = 68;
      for (let gx = (time * 18) % step; gx < w; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx - 90, h);
        ctx.stroke();
      }
      ctx.restore();

      // Draw luminous edges + animated data pulse packets
      EDGES.forEach(([aIdx, bIdx], edgeIdx) => {
        const a = pts[aIdx];
        const b = pts[bIdx];
        const isHot = a.layer === stage || b.layer === stage;
        const isAmber = a.accent === 'amber' || b.accent === 'amber';

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineWidth = isHot ? 1.9 : 1.1;
        ctx.strokeStyle = isAmber
          ? isDark
            ? `rgba(245, 158, 11, ${isHot ? 0.58 : 0.24})`
            : `rgba(217, 119, 6, ${isHot ? 0.5 : 0.22})`
          : isDark
            ? `rgba(46, 196, 255, ${isHot ? 0.65 : 0.28})`
            : `rgba(2, 132, 199, ${isHot ? 0.55 : 0.24})`;
        ctx.stroke();

        // Traveling signal packet along each active connection
        const t = (time * (isHot ? 0.72 : 0.42) + edgeIdx * 0.19) % 1;
        const px = a.x + (b.x - a.x) * t;
        const py = a.y + (b.y - a.y) * t;
        const tailT = Math.max(0, t - 0.12);
        const tx = a.x + (b.x - a.x) * tailT;
        const ty = a.y + (b.y - a.y) * tailT;

        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(px, py);
        ctx.lineWidth = isHot ? 3 : 2;
        ctx.strokeStyle = isAmber
          ? isDark
            ? 'rgba(253, 224, 71, 0.92)'
            : 'rgba(217, 119, 6, 0.9)'
          : isDark
            ? 'rgba(125, 224, 255, 0.95)'
            : 'rgba(2, 132, 199, 0.92)';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(px, py, isHot ? 3.5 : 2.3, 0, Math.PI * 2);
        ctx.fillStyle = isAmber
          ? isDark
            ? '#FDE047'
            : '#D97706'
          : isDark
            ? '#BAE6FD'
            : '#0284C7';
        ctx.fill();
        ctx.restore();
      });

      // Draw glowing isometric diamond/cube nodes
      for (const p of pts) {
        const size = p.active ? 11 : 7;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.PI / 4 + time * 0.2);

        if (p.active) {
          ctx.shadowBlur = 20;
          ctx.shadowColor =
            p.accent === 'amber'
              ? 'rgba(245, 158, 11, 0.75)'
              : 'rgba(46, 196, 255, 0.8)';
        }

        ctx.fillStyle =
          p.accent === 'amber'
            ? isDark
              ? `rgba(245, 158, 11, ${p.active ? 0.85 : 0.45})`
              : `rgba(217, 119, 6, ${p.active ? 0.82 : 0.45})`
            : isDark
              ? `rgba(46, 196, 255, ${p.active ? 0.88 : 0.48})`
              : `rgba(2, 132, 199, ${p.active ? 0.85 : 0.48})`;
        ctx.fillRect(-size, -size, size * 2, size * 2);

        ctx.strokeStyle =
          p.accent === 'amber'
            ? isDark
              ? 'rgba(253, 224, 71, 0.9)'
              : 'rgba(180, 83, 9, 0.85)'
            : isDark
              ? 'rgba(186, 230, 253, 0.9)'
              : 'rgba(3, 105, 161, 0.85)';
        ctx.lineWidth = 1.3;
        ctx.strokeRect(-size, -size, size * 2, size * 2);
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
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
