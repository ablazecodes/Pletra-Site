import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { MaskReveal } from './MotionPrimitives';

export function HeroSection() {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onScroll = () => setExpanded(window.scrollY > 140);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[86vh] items-center overflow-hidden bg-transparent py-20 sm:py-28 lg:py-32"
    >
      {/* Measured contrast scrim over left editorial column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-white/92 via-white/62 to-transparent dark:from-[#05060A]/90 dark:via-[#05060A]/52 dark:to-transparent"
      />

      <div className="relative z-20 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-7">
          <MaskReveal immediate delay={0.04}>
            <p className="font-mono-tabular text-xs sm:text-sm font-semibold tracking-wider text-[#0369A1] dark:text-[#2EC4FF]">
              Certified Salesforce Partner · Est. 2018 ·{' '}
              <span className="text-[#B45309] dark:text-[#F59E0B]">USA, Belgium &amp; India</span>
            </p>
          </MaskReveal>

          <MaskReveal immediate delay={0.12}>
            <h1 className="font-display text-balance text-4xl font-bold tracking-tight text-[#050914] dark:text-[#F4F6FB] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
              Salesforce Implementation Partner for Sales, Service, CPQ &amp; AI
            </h1>
          </MaskReveal>

          <MaskReveal immediate delay={0.2}>
            <p className="max-w-2xl text-base leading-relaxed text-[#1E293B] dark:text-[#CBD5E1] sm:text-lg">
              Salesforce consulting, implementation and Agentforce solutions for SMBs and enterprises since 2018.
            </p>
          </MaskReveal>

          <MaskReveal immediate delay={0.28}>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton href="#contact" variant="primary">
                Talk to our Salesforce expert
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <MagneticButton href="#case-studies" variant="secondary">
                See case studies
              </MagneticButton>
            </div>
          </MaskReveal>
        </div>
      </div>

      {/* Aligned Bottom Architecture Readout */}
      <div className="hidden sm:block absolute bottom-6 inset-x-0 z-20 pointer-events-none">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex items-center gap-3 text-xs font-mono-tabular text-slate-700 dark:text-[#94A3B8]">
          <span>Customer 360 Lattice</span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-[#0369A1] dark:text-[#2EC4FF]">
            {expanded ? 'Expanding Distributed Cloud Nodes' : 'Unified Platform Core'}
          </span>
        </div>
      </div>
    </section>
  );
}
