import React, { useRef, useState } from 'react';
import { useIsTouchDevice, useReducedMotion } from '../hooks/useReducedMotion';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  as?: 'div' | 'button' | 'article';
  ariaLabel?: string;
}

export function SpotlightCard({
  children,
  className = '',
  onClick,
  as = 'div',
  ariaLabel,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || isTouch || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  const baseClass = `relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:shadow-none dark:border-white/10 dark:bg-[#0B0E17] transition-[border-color,background-color,transform] duration-200 hover:border-[#0284C7]/50 dark:hover:border-[#2EC4FF]/45 ${className}`;

  const spotlightOverlay =
    !reducedMotion && !isTouch ? (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, rgba(46, 196, 255, 0.14), rgba(245, 158, 11, 0.05) 45%, transparent 72%)`,
        }}
      />
    ) : null;

  if (as === 'button') {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`${baseClass} text-left w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F8FC] dark:focus-visible:ring-offset-[#05060A]`}
      >
        <div ref={cardRef} className="relative h-full w-full">
          {spotlightOverlay}
          <div className="relative z-10 h-full">{children}</div>
        </div>
      </button>
    );
  }

  const Tag = as === 'article' ? 'article' : 'div';

  return (
    <Tag
      ref={cardRef as React.RefObject<HTMLDivElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={baseClass}
    >
      {spotlightOverlay}
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
}
