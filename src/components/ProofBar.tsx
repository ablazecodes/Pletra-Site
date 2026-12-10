import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';
import { CLIENT_LOGOS, STATS } from '../data/pletratechData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import {
  StatCertifiedIcon,
  StatProjectsIcon,
  StatSatisfactionIcon,
} from './BrandIcons';
import { FloatingCard, ScrollReveal } from './MotionPrimitives';

function AnimatedCounter({
  target,
  suffix,
  start,
  reducedMotion,
  isAmber,
}: {
  target: number;
  suffix: string;
  start: boolean;
  reducedMotion: boolean;
  isAmber: boolean;
}) {
  const [val, setVal] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setVal(target);
      return;
    }
    if (!start) return;

    let rafId = 0;
    const duration = 1100;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setVal(Math.round(eased * target));
      if (elapsed < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [start, target, reducedMotion]);

  return (
    <span className="font-mono-tabular text-4xl font-semibold tracking-tight text-[#050914] dark:text-[#F4F6FB] sm:text-5xl">
      {val}
      <span
        className={
          isAmber
            ? 'text-[#B45309] dark:text-[#F59E0B]'
            : 'text-[#0284C7] dark:text-[#2EC4FF]'
        }
      >
        {suffix}
      </span>
    </span>
  );
}

function ClientLogoBadge({ name, markStyle }: { name: string; markStyle: string }) {
  const fontClass =
    markStyle === 'mono'
      ? 'font-mono tracking-wider text-sm'
      : markStyle === 'condensed'
        ? 'font-display font-bold tracking-tight text-base'
        : markStyle === 'serif'
          ? 'font-display font-medium tracking-normal text-base'
          : 'font-display font-semibold tracking-tight text-base';

  return (
    <div
      className="flex h-12 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-white/95 px-5 text-[#0F172A] shadow-xs dark:shadow-none dark:border-white/15 dark:bg-[#0B0E17]/90 dark:text-[#CBD5E1] transition-[border-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#0284C7] hover:text-[#050914] dark:hover:border-[#2EC4FF]/55 dark:hover:text-[#F4F6FB]"
      title={`${name} — Placeholder wordmark (replace with official SVG logo)`}
    >
      <span className={`whitespace-nowrap ${fontClass}`}>{name}</span>
    </div>
  );
}

export function ProofBar() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 300 });
  const velocityShift = useTransform(smoothVelocity, [-1500, 1500], [28, -28]);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Proven delivery metrics and enterprise clients"
      className="relative z-20 border-y border-sky-200/80 dark:border-white/10 bg-sky-50/40 dark:bg-[#070B14]/45 backdrop-blur-[1px] py-14 sm:py-16 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
        {/* 3 Floating Animated Stat Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {STATS.map((stat, idx) => (
            <FloatingCard key={stat.id} floatIndex={idx} floatRange={5} tiltMax={3}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-sky-200 bg-white/90 backdrop-blur-md p-6 shadow-[0_12px_30px_rgba(2,132,199,0.1)] dark:shadow-[0_18px_40px_rgba(0,0,0,0.45)] dark:border-white/15 dark:bg-[#05060A]/80 transition-[border-color,box-shadow] duration-200 hover:border-[#0284C7] hover:shadow-[0_18px_36px_rgba(2,132,199,0.18)] dark:hover:border-[#2EC4FF]/45">
                <div className="flex items-start justify-between gap-4">
                  <AnimatedCounter
                    target={stat.target}
                    suffix={stat.suffix}
                    start={visible}
                    reducedMotion={reducedMotion}
                    isAmber={idx === 1}
                  />
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-200/80 bg-sky-50/80 text-[#0284C7] dark:border-white/10 dark:bg-[#0B0E17] dark:text-[#2EC4FF]">
                    {idx === 0 ? (
                      <StatProjectsIcon className="h-7 w-7" />
                    ) : idx === 1 ? (
                      <StatSatisfactionIcon className="h-7 w-7" />
                    ) : (
                      <StatCertifiedIcon className="h-7 w-7" />
                    )}
                  </div>
                </div>
                <div className="mt-4 space-y-1">
                  <h2 className="font-display text-base font-semibold text-[#050914] dark:text-[#F4F6FB]">
                    {stat.label}
                  </h2>
                  <p className="text-sm text-slate-700 dark:text-[#A5B0C7]">{stat.detail}</p>
                </div>
              </div>
            </FloatingCard>
          ))}
        </div>

        {/* Client Logo Marquee */}
        <ScrollReveal delay={0.1} className="space-y-4 pt-2">
          <p className="font-mono-tabular text-xs sm:text-sm font-semibold text-[#0369A1] dark:text-[#94A3B8]">
            Trusted by global enterprises and high-growth technology teams
          </p>

          <div className="marquee-container relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-sky-50/90 dark:from-[#070B14]/85 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-sky-50/90 dark:from-[#070B14]/85 to-transparent" />

            <motion.div style={reducedMotion ? undefined : { x: velocityShift }}>
              <div className="marquee-track gap-4 py-1">
                {CLIENT_LOGOS.map((client) => (
                  <ClientLogoBadge
                    key={`a-${client.name}`}
                    name={client.name}
                    markStyle={client.markStyle}
                  />
                ))}
                {CLIENT_LOGOS.map((client) => (
                  <div key={`b-${client.name}`} className="marquee-duplicate" aria-hidden="true">
                    <ClientLogoBadge name={client.name} markStyle={client.markStyle} />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
