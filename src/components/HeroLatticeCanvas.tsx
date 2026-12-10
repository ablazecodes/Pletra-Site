import { useEffect, useRef } from 'react';
import { useIsTouchDevice, useReducedMotion } from '../hooks/useReducedMotion';
import { useTheme } from '../hooks/useTheme';

interface CubeNode {
  gx: number;
  gy: number;
  gz: number;
}

const CUBE_NODES: CubeNode[] = (() => {
  const nodes: CubeNode[] = [];
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        nodes.push({ gx: x, gy: y, gz: z });
      }
    }
  }
  return nodes;
})();

export function HeroLatticeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollTargetRef = useRef(0);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      const maxScroll = container ? Math.max(480, container.clientHeight * 0.56) : 560;
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollTargetRef.current = ratio;
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let currentDecomp = 0;
    let smoothPx = 0;
    let smoothPy = 0;
    let time = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(320, Math.floor(rect.width * dpr));
      canvas.height = Math.max(480, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(container);
    window.addEventListener('resize', resize);

    const drawIsoCube = (
      cx: number,
      cy: number,
      size: number,
      mode: 'core' | 'corner' | 'base',
      isDark: boolean
    ) => {
      const h = size * 0.5;
      const w = size * 0.866;
      const isCore = mode === 'core';
      const isCorner = mode === 'corner';

      if (isDark) {
        ctx.save();
        if (isCore || isCorner) {
          ctx.shadowBlur = isCore ? 28 : 18;
          ctx.shadowColor = isCore ? 'rgba(46, 196, 255, 0.78)' : 'rgba(245, 158, 11, 0.62)';
        }

        // Top face
        ctx.beginPath();
        ctx.moveTo(cx, cy - size);
        ctx.lineTo(cx + w, cy - h);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx - w, cy - h);
        ctx.closePath();
        ctx.fillStyle = isCore
          ? 'rgba(56, 208, 255, 0.78)'
          : isCorner
            ? 'rgba(251, 191, 36, 0.58)'
            : 'rgba(30, 58, 102, 0.9)';
        ctx.fill();
        ctx.strokeStyle = isCore
          ? 'rgba(186, 243, 255, 1)'
          : isCorner
            ? 'rgba(253, 224, 71, 0.96)'
            : 'rgba(56, 208, 255, 0.68)';
        ctx.lineWidth = isCore ? 1.65 : 1.2;
        ctx.stroke();

        // Left face
        ctx.beginPath();
        ctx.moveTo(cx - w, cy - h);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx, cy + size);
        ctx.lineTo(cx - w, cy + h);
        ctx.closePath();
        ctx.fillStyle = isCore
          ? 'rgba(46, 196, 255, 0.5)'
          : isCorner
            ? 'rgba(217, 119, 6, 0.48)'
            : 'rgba(17, 32, 60, 0.94)';
        ctx.fill();
        ctx.strokeStyle = isCore
          ? 'rgba(125, 224, 255, 0.92)'
          : isCorner
            ? 'rgba(245, 158, 11, 0.78)'
            : 'rgba(56, 208, 255, 0.38)';
        ctx.stroke();

        // Right face
        ctx.beginPath();
        ctx.moveTo(cx + w, cy - h);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx, cy + size);
        ctx.lineTo(cx + w, cy + h);
        ctx.closePath();
        ctx.fillStyle = isCore
          ? 'rgba(14, 145, 184, 0.64)'
          : isCorner
            ? 'rgba(180, 83, 9, 0.52)'
            : 'rgba(11, 20, 40, 0.96)';
        ctx.fill();
        ctx.strokeStyle = isCore
          ? 'rgba(46, 196, 255, 0.88)'
          : isCorner
            ? 'rgba(245, 158, 11, 0.72)'
            : 'rgba(148, 163, 184, 0.28)';
        ctx.stroke();
        ctx.restore();
      } else {
        // Vivid Light Mode: Deep Sapphire-Slate + Electric Sky Cyan + Rich Amber Gold
        ctx.save();
        if (isCore || isCorner) {
          ctx.shadowBlur = isCore ? 22 : 14;
          ctx.shadowColor = isCore ? 'rgba(14, 165, 233, 0.48)' : 'rgba(217, 119, 6, 0.42)';
        }

        // Top face
        ctx.beginPath();
        ctx.moveTo(cx, cy - size);
        ctx.lineTo(cx + w, cy - h);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx - w, cy - h);
        ctx.closePath();
        ctx.fillStyle = isCore
          ? 'rgba(14, 165, 233, 0.88)'
          : isCorner
            ? 'rgba(245, 158, 11, 0.82)'
            : 'rgba(224, 242, 254, 0.96)';
        ctx.fill();
        ctx.strokeStyle = isCore
          ? 'rgba(3, 105, 161, 1)'
          : isCorner
            ? 'rgba(180, 83, 9, 0.98)'
            : 'rgba(2, 132, 199, 0.6)';
        ctx.lineWidth = isCore ? 1.55 : 1.15;
        ctx.stroke();

        // Left face
        ctx.beginPath();
        ctx.moveTo(cx - w, cy - h);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx, cy + size);
        ctx.lineTo(cx - w, cy + h);
        ctx.closePath();
        ctx.fillStyle = isCore
          ? 'rgba(2, 132, 199, 0.76)'
          : isCorner
            ? 'rgba(217, 119, 6, 0.68)'
            : 'rgba(186, 230, 253, 0.92)';
        ctx.fill();
        ctx.strokeStyle = isCore
          ? 'rgba(3, 105, 161, 0.88)'
          : isCorner
            ? 'rgba(180, 83, 9, 0.8)'
            : 'rgba(2, 132, 199, 0.48)';
        ctx.stroke();

        // Right face
        ctx.beginPath();
        ctx.moveTo(cx + w, cy - h);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx, cy + size);
        ctx.lineTo(cx + w, cy + h);
        ctx.closePath();
        ctx.fillStyle = isCore
          ? 'rgba(7, 89, 133, 0.86)'
          : isCorner
            ? 'rgba(180, 83, 9, 0.76)'
            : 'rgba(125, 211, 252, 0.9)';
        ctx.fill();
        ctx.strokeStyle = isCore
          ? 'rgba(3, 105, 161, 0.9)'
          : isCorner
            ? 'rgba(146, 64, 14, 0.8)'
            : 'rgba(2, 132, 199, 0.5)';
        ctx.stroke();
        ctx.restore();
      }
    };

    const render = () => {
      time += 0.011;
      currentDecomp += (scrollTargetRef.current - currentDecomp) * 0.1;
      smoothPx += (pointerRef.current.x - smoothPx) * 0.08;
      smoothPy += (pointerRef.current.y - smoothPy) * 0.08;

      const isDark = themeRef.current === 'dark';
      const width = container.clientWidth || 1280;
      const height = container.clientHeight || 1100;
      ctx.clearRect(0, 0, width, height);

      const isDesktop = width >= 1024;
      const vh = Math.min(height * 0.66, window.innerHeight * 0.86 || 680);

      // Anchor inside Hero at scroll=0, then expand and cascade down across Section 2 on scroll
      const centerX = isDesktop
        ? width * (0.71 - currentDecomp * 0.21)
        : width * 0.5;
      const startY = isDesktop ? vh * 0.5 : vh * 0.68;
      const centerY = startY + currentDecomp * (height * 0.34);

      const baseCubeSize = isDesktop
        ? Math.min(width * 0.056, vh * 0.092)
        : Math.min(width * 0.085, vh * 0.072);

      const spread = 1.06 + currentDecomp * (isDesktop ? 2.9 : 2.0);
      const rotY = 0.68 + smoothPx * 0.24 + Math.sin(time * 0.45) * 0.08 + currentDecomp * 0.42;
      const rotX = 0.5 + smoothPy * 0.14 - currentDecomp * 0.1;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Primary halo behind matrix core
      const halo = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, baseCubeSize * 7.5);
      if (isDark) {
        halo.addColorStop(0, 'rgba(46, 196, 255, 0.28)');
        halo.addColorStop(0.45, 'rgba(245, 158, 11, 0.1)');
        halo.addColorStop(1, 'rgba(5, 6, 10, 0)');
      } else {
        halo.addColorStop(0, 'rgba(14, 165, 233, 0.24)');
        halo.addColorStop(0.5, 'rgba(245, 158, 11, 0.11)');
        halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      // Ambient satellite micro-cubes drifting smoothly across Section 2 band
      const sec2CenterY = height * 0.78;
      for (let s = 0; s < 10; s++) {
        const phase = s * 1.15;
        const sx =
          ((s + 0.5) / 10) * width +
          Math.sin(time * 0.65 + phase) * 32 +
          smoothPx * 18;
        const sy =
          sec2CenterY +
          Math.cos(time * 0.8 + phase) * (height * 0.11) +
          (s % 2 === 0 ? -42 : 46);
        const mode: 'core' | 'corner' | 'base' =
          s % 4 === 0 ? 'corner' : s % 3 === 0 ? 'core' : 'base';
        drawIsoCube(sx, sy, baseCubeSize * 0.46, mode, isDark);
      }

      const projected = CUBE_NODES.map((node, index) => {
        const spacing = baseCubeSize * 1.78 * spread;
        const verticalExpand = 1 + currentDecomp * 0.55;
        const floatY =
          currentDecomp > 0.04
            ? Math.sin(time * 1.3 + index * 0.42) * 10 * currentDecomp
            : Math.sin(time * 0.9) * 3;

        const x0 = node.gx * spacing;
        const y0 = node.gy * spacing * verticalExpand + floatY;
        const z0 = node.gz * spacing;

        const x1 = x0 * cosY - z0 * sinY;
        const z1 = x0 * sinY + z0 * cosY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;

        return {
          sx: centerX + x1,
          sy: centerY + y2,
          depth: z2,
          isCore: node.gx === 0 && node.gy === 0 && node.gz === 0,
          isCorner: Math.abs(node.gx) + Math.abs(node.gy) + Math.abs(node.gz) === 3,
        };
      });

      // Luminous connection filaments spanning Hero and Section 2
      if (currentDecomp > 0.02) {
        const core = projected[13];
        ctx.save();
        ctx.lineWidth = 1.45;
        const filamentIntensity = 0.3 + currentDecomp * 0.65;
        projected.forEach((p, idx) => {
          if (idx === 13) return;
          if (idx % 2 === 0 || p.isCorner) {
            ctx.beginPath();
            ctx.moveTo(core.sx, core.sy);
            ctx.lineTo(p.sx, p.sy);
            ctx.strokeStyle = isDark
              ? p.isCorner
                ? `rgba(251, 191, 36, ${0.58 * filamentIntensity})`
                : `rgba(56, 208, 255, ${0.62 * filamentIntensity})`
              : p.isCorner
                ? `rgba(217, 119, 6, ${0.56 * filamentIntensity})`
                : `rgba(2, 132, 199, ${0.58 * filamentIntensity})`;
            ctx.stroke();
          }
        });
        ctx.restore();
      }

      projected.sort((a, b) => a.depth - b.depth);

      const nodeScale = baseCubeSize * (1 - currentDecomp * 0.12);
      for (const p of projected) {
        const mode = p.isCore
          ? 'core'
          : p.isCorner
            ? 'corner'
            : 'base';
        drawIsoCube(p.sx, p.sy, nodeScale, mode, isDark);
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || isTouch) return;
    const onMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      if (e.clientY > rect.bottom) return;
      pointerRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / Math.max(1, rect.height) - 0.5) * 2,
      };
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reducedMotion, isTouch]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Continuous architectural grid across Section 1 and Section 2 */}
      <div
        className="absolute inset-0 opacity-65 dark:opacity-35"
        style={{
          backgroundImage:
            theme === 'dark'
              ? 'linear-gradient(to right, rgba(46,196,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(46,196,255,0.07) 1px, transparent 1px)'
              : 'linear-gradient(to right, rgba(2,132,199,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(2,132,199,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {reducedMotion ? (
        <div className="flex h-[86vh] w-full items-center justify-end pr-12 opacity-65">
          <svg
            viewBox="0 0 320 280"
            className="h-96 w-96 text-[#0284C7] dark:text-[#2EC4FF]"
            role="img"
            aria-label="Customer 360 unified platform geometric diagram"
          >
            <g stroke="currentColor" strokeWidth="1.4" fill="none">
              <polygon points="160,36 244,84 160,132 76,84" fill="currentColor" fillOpacity="0.22" />
              <polygon points="76,84 160,132 160,228 76,180" fill="currentColor" fillOpacity="0.12" />
              <polygon points="244,84 160,132 160,228 244,180" fill="currentColor" fillOpacity="0.16" />
            </g>
          </svg>
        </div>
      ) : (
        <canvas ref={canvasRef} className="relative z-10 h-full w-full" />
      )}
    </div>
  );
}
