import { useEffect, useState } from 'react';
import { useIsTouchDevice, useReducedMotion } from '../hooks/useReducedMotion';
import { useTheme } from '../hooks/useTheme';

export function CursorGlow() {
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const { theme } = useTheme();
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -500,
    y: -500,
    visible: false,
  });

  useEffect(() => {
    if (reducedMotion || isTouch) return;

    let rafId = 0;
    let nextX = -500;
    let nextY = -500;
    let dirty = false;

    const update = () => {
      if (dirty) {
        setPos({ x: nextX, y: nextY, visible: true });
        dirty = false;
      }
      rafId = window.requestAnimationFrame(update);
    };

    const handleMove = (e: MouseEvent) => {
      nextX = e.clientX;
      nextY = e.clientY;
      dirty = true;
    };

    const handleLeave = () => {
      setPos((prev) => ({ ...prev, visible: false }));
    };

    rafId = window.requestAnimationFrame(update);
    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [reducedMotion, isTouch]);

  if (reducedMotion || isTouch) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
      style={{
        opacity: pos.visible ? 1 : 0,
        background:
          theme === 'dark'
            ? `radial-gradient(640px circle at ${pos.x}px ${pos.y}px, rgba(46, 196, 255, 0.085), rgba(245, 158, 11, 0.03) 42%, transparent 74%)`
            : `radial-gradient(640px circle at ${pos.x}px ${pos.y}px, rgba(2, 132, 199, 0.075), rgba(217, 119, 6, 0.025) 42%, transparent 74%)`,
      }}
    />
  );
}
