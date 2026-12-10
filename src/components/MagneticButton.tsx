import React, { useRef, useState } from 'react';
import { useIsTouchDevice, useReducedMotion } from '../hooks/useReducedMotion';
import { soundEngine } from '../utils/soundEngine';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary';
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isTouch || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    const clampedX = Math.max(-6, Math.min(6, dx));
    const clampedY = Math.max(-6, Math.min(6, dy));
    setOffset({ x: clampedX, y: clampedY });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    variant === 'primary'
      ? 'bg-[#0284C7] text-white hover:bg-[#0369A1] shadow-[0_10px_26px_rgba(2,132,199,0.28)] dark:bg-[#2EC4FF] dark:text-[#05060A] dark:hover:bg-[#5CD2FF] dark:shadow-[0_0_24px_rgba(46,196,255,0.26)] font-semibold'
      : 'bg-white text-[#091126] border border-slate-300 hover:border-[#0284C7] hover:bg-sky-50/60 dark:bg-[#0B0E17] dark:text-[#F4F6FB] dark:border-white/15 dark:hover:border-[#F59E0B]/55 dark:hover:bg-[#111625] font-medium';

  const sharedClasses = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm whitespace-nowrap shrink-0 transition-[background-color,border-color,color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F8FC] dark:focus-visible:ring-offset-[#05060A] disabled:opacity-50 disabled:cursor-not-allowed ${baseStyles} ${className}`;

  const handleAction = () => {
    soundEngine.playClick();
    onClick?.();
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="inline-block"
    >
      {href ? (
        <a href={href} onClick={handleAction} aria-label={ariaLabel} className={sharedClasses}>
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={handleAction}
          disabled={disabled}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {children}
        </button>
      )}
    </div>
  );
}
