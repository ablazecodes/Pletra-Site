import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { INDUSTRIES } from '../data/pletratechData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { soundEngine } from '../utils/soundEngine';
import { IndustryIcon } from './BrandIcons';
import { FloatingCard, MaskReveal, ScrollReveal } from './MotionPrimitives';

interface IndustriesSectionProps {
  onSelectIndustryForContact: (industryName: string) => void;
}

export function IndustriesSection({ onSelectIndustryForContact }: IndustriesSectionProps) {
  const [activeId, setActiveId] = useState(INDUSTRIES[0].id);
  const reducedMotion = useReducedMotion();
  const active = INDUSTRIES.find((i) => i.id === activeId) ?? INDUSTRIES[0];

  const handleSelect = (id: string) => {
    soundEngine.playClick();
    setActiveId(id);
  };

  return (
    <section id="industries" aria-labelledby="industries-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10">
        <ScrollReveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 dark:border-white/10 pb-6">
          <div className="space-y-2">
            <p className="font-mono-tabular text-sm font-semibold tracking-wide text-[#0369A1] dark:text-[#38BDF8]">
              04. Vertical Expertise
            </p>
            <MaskReveal>
              <h2
                id="industries-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#050914] dark:text-[#F4F6FB] sm:text-4xl"
              >
                Built for six regulated and high-velocity industries
              </h2>
            </MaskReveal>
          </div>
          <p className="max-w-md text-sm text-[#1E293B] dark:text-[#CBD5E1]">
            Industry-specific data models, compliance controls, and Salesforce Industries workflows.
          </p>
        </ScrollReveal>

        {/* Wrapping interactive industry tabs — zero horizontal scrollbar on mobile */}
        <div
          role="tablist"
          aria-label="Industries served"
          className="flex flex-wrap items-center gap-2"
        >
          {INDUSTRIES.map((industry) => {
            const isSelected = industry.id === activeId;
            return (
              <button
                key={industry.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`industry-panel-${industry.id}`}
                id={`industry-tab-${industry.id}`}
                onClick={() => handleSelect(industry.id)}
                className={`relative min-h-[44px] rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] ${
                  isSelected
                    ? 'text-white dark:text-[#05060A] font-semibold'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0284C7] dark:border-white/10 dark:bg-[#0B0E17] dark:text-[#A5B0C7] dark:hover:border-[#2EC4FF]/40 dark:hover:text-[#F4F6FB]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="industry-active-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-[#0284C7] dark:bg-[#2EC4FF] shadow-[0_6px_18px_rgba(2,132,199,0.28)] dark:shadow-none"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <IndustryIcon
                    id={industry.id}
                    className={`h-4 w-4 shrink-0 ${
                      isSelected
                        ? 'text-white dark:text-[#05060A]'
                        : 'text-[#0284C7] dark:text-[#2EC4FF]'
                    }`}
                  />
                  <span>{industry.name}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Floating Active Industry Blueprint */}
        <FloatingCard floatIndex={2} floatRange={4} tiltMax={2}>
          <div
            role="tabpanel"
            id={`industry-panel-${active.id}`}
            aria-labelledby={`industry-tab-${active.id}`}
            className="rounded-2xl border border-slate-200 bg-white shadow-md dark:border-white/10 dark:bg-[#0B0E17] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] p-6 sm:p-10"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reducedMotion ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, x: -12 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-6 space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-sky-200 bg-sky-50 text-[#0284C7] dark:border-white/10 dark:bg-[#05060A] dark:text-[#2EC4FF]">
                      <IndustryIcon id={active.id} className="h-6 w-6" />
                    </div>
                    <p className="font-mono-tabular text-xs font-semibold text-[#B45309] dark:text-[#F59E0B]">
                      {active.name} Architecture
                    </p>
                  </div>
                  <h3 className="font-display text-balance text-2xl font-bold text-slate-900 dark:text-[#F4F6FB] sm:text-3xl">
                    {active.headline}
                  </h3>
                  <p className="text-base leading-relaxed text-slate-600 dark:text-[#A5B0C7]">
                    {active.summary}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-[#7E8AA3]">
                    Core stack:{' '}
                    <span className="text-slate-900 dark:text-[#F4F6FB]">
                      {active.cloudsUsed.join(' · ')}
                    </span>
                  </p>
                </div>

                <div className="lg:col-span-6 flex flex-col justify-between gap-6 border-t border-slate-200 dark:border-white/10 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <div className="space-y-3">
                    <h4 className="font-mono-tabular text-xs text-slate-500 dark:text-[#7E8AA3]">
                      Operational Bottlenecks Solved
                    </h4>
                    <ul className="space-y-3">
                      {active.challengesSolved.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-[#A5B0C7]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7] dark:text-[#2EC4FF]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-4 border-t border-slate-200 dark:border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-medium text-slate-900 dark:text-[#F4F6FB]">
                      {active.blueprintOutcome}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        onSelectIndustryForContact(active.name);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:text-[#B45309] dark:text-[#2EC4FF] dark:hover:text-[#F59E0B] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] rounded"
                    >
                      <span>Scope {active.name} project</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </FloatingCard>
      </div>
    </section>
  );
}
