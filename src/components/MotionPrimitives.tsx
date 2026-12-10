import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useIsTouchDevice, useReducedMotion } from '../hooks/useReducedMotion';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  yOffset = 18,
  className = '',
}: ScrollRevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.96, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Antrazal-inspired kinetic headline reveal (never starts invisible at opacity 0)
interface MaskRevealProps {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

export function MaskReveal({
  children,
  delay = 0,
  immediate = false,
  className = '',
}: MaskRevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <div className={className}>
        <motion.div
          initial={{ y: 18, opacity: 0.95 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <div className={className}>
      <motion.div
        initial={{ y: 16, opacity: 0.96 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollParallaxProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

export function ScrollParallax({
  children,
  offset = 28,
  className = '',
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.4 });

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: smoothY, willChange: 'transform' }}>{children}</motion.div>
    </div>
  );
}

interface FloatingCardProps {
  children: React.ReactNode;
  floatIndex?: number;
  floatRange?: number;
  tiltMax?: number;
  className?: string;
}

export function FloatingCard({
  children,
  floatIndex = 0,
  floatRange = 6,
  tiltMax = 4,
  className = '',
}: FloatingCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovering: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isTouch || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * tiltMax * 2,
      ry: px * tiltMax * 2,
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovering: false });
  };

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const duration = 4.6 + (floatIndex % 4) * 0.7;
  const delay = (floatIndex % 5) * 0.35;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0.96, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, delay: Math.min(0.28, floatIndex * 0.05), ease: [0.16, 1, 0.3, 1] }}
      className={className}
      style={{ perspective: 1000 }}
    >
      <motion.div
        animate={tilt.hovering ? { y: -6 } : { y: [0, -floatRange, 0] }}
        transition={
          tilt.hovering
            ? { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
            : {
                duration,
                delay,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut',
              }
        }
        style={{
          rotateX: tilt.rx,
          rotateY: tilt.ry,
          transformStyle: 'preserve-3d',
          transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
          willChange: 'transform',
        }}
        className="h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
