import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const STAGES = [
  { id: 'top', num: '01', label: 'Platform' },
  { id: 'services', num: '02', label: 'Capabilities' },
  { id: 'agentforce', num: '03', label: 'Agentforce' },
  { id: 'industries', num: '04', label: 'Verticals' },
  { id: 'case-studies', num: '05', label: 'Evidence' },
  { id: 'contact', num: '06', label: 'Discovery' },
];

export function StageHud() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setProgress(pct);

      const viewportMid = window.scrollY + window.innerHeight * 0.4;
      let currentIdx = 0;
      for (let i = 0; i < STAGES.length; i++) {
        const el = document.getElementById(STAGES[i].id);
        if (el && el.offsetTop <= viewportMid) {
          currentIdx = i;
        }
      }
      setActiveIndex(currentIdx);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const current = STAGES[activeIndex];

  return (
    <aside
      aria-label="Page section progress"
      className="hidden lg:flex fixed bottom-6 right-6 z-30 items-center gap-3 rounded-lg border border-sky-300 bg-white/95 shadow-lg dark:shadow-none dark:border-white/10 dark:bg-[#0B0E17]/90 px-3.5 py-2 backdrop-blur-md"
    >
      <span className="font-mono-tabular text-xs font-semibold text-[#0369A1] dark:text-[#2EC4FF]">
        Stage {current.num} / 06
      </span>
      <span className="text-slate-400 dark:text-white/25" aria-hidden="true">
        ·
      </span>
      <span className="text-xs font-semibold text-[#050914] dark:text-[#F4F6FB]">{current.label}</span>
      <div
        className="ml-1 h-1 w-14 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#0284C7] to-[#D97706] dark:from-[#2EC4FF] dark:to-[#F59E0B]"
          style={{
            transform: `scaleX(${Math.max(0.08, progress)})`,
            transformOrigin: 'left',
            transition: reducedMotion ? 'none' : 'transform 120ms linear',
          }}
        />
      </div>
    </aside>
  );
}
