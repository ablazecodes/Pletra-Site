import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES, PILLARS, TESTIMONIALS } from '../data/pletratechData';
import { FloatingCard, MaskReveal, ScrollParallax, ScrollReveal } from './MotionPrimitives';
import { OrbitalFieldCanvas } from './OrbitalFieldCanvas';
import { SpotlightCard } from './SpotlightCard';

export function WhyAndCaseStudies() {
  return (
    <>
      {/* Section 8: Why PletraTech (Four Pillars) */}
      <section
        aria-labelledby="why-heading"
        className="relative overflow-hidden border-t border-sky-200/80 dark:border-white/10 bg-[#F0F7FF] dark:bg-[#0B0E17]/40 py-20 sm:py-24 transition-colors duration-300"
      >
        <OrbitalFieldCanvas />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          <ScrollReveal className="space-y-2">
            <p className="font-mono-tabular text-sm font-semibold tracking-wide text-[#0369A1] dark:text-[#38BDF8]">
              06. Why PletraTech
            </p>
            <MaskReveal>
              <h2
                id="why-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#050914] dark:text-[#F4F6FB] sm:text-4xl"
              >
                Enterprise rigor across every time zone
              </h2>
            </MaskReveal>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar, idx) => (
              <FloatingCard key={pillar.index} floatIndex={idx} floatRange={4} tiltMax={3}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:shadow-none dark:border-white/10 dark:bg-[#05060A]/80 transition-colors duration-200 hover:border-[#0284C7]/45 dark:hover:border-[#2EC4FF]/35 space-y-4">
                  <div className="space-y-3">
                    <span
                      className={`font-mono-tabular text-xs ${
                        idx % 2 === 0
                          ? 'text-[#0284C7] dark:text-[#2EC4FF]'
                          : 'text-[#B45309] dark:text-[#F59E0B]'
                      }`}
                    >
                      {pillar.index}. {pillar.metric}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-[#F4F6FB]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A5B0C7]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </FloatingCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Case Studies Teaser & Testimonials */}
      <section
        id="case-studies"
        aria-labelledby="case-studies-heading"
        className="border-t border-slate-200 dark:border-white/10 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-14">
          <ScrollReveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 dark:border-white/10 pb-6">
            <div className="space-y-2">
              <p className="font-mono-tabular text-sm font-semibold tracking-wide text-[#0369A1] dark:text-[#38BDF8]">
                07. Client Impact
              </p>
              <MaskReveal>
                <h2
                  id="case-studies-heading"
                  className="font-display text-3xl font-bold tracking-tight text-[#050914] dark:text-[#F4F6FB] sm:text-4xl"
                >
                  Selected delivery outcomes
                </h2>
              </MaskReveal>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0284C7] hover:text-[#B45309] dark:text-[#2EC4FF] dark:hover:text-[#F59E0B] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] rounded"
            >
              <span>Request full case study dossier</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </ScrollReveal>

          {/* 3 Floating Case Study Cards with Alternating Scroll Parallax */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CASE_STUDIES.map((cs, idx) => (
              <ScrollParallax key={cs.id} offset={idx === 1 ? -18 : 14} className="h-full">
                <FloatingCard floatIndex={idx} floatRange={5} tiltMax={3.5} className="h-full">
                  <SpotlightCard
                    as="article"
                    className="h-full p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-sm hover:shadow-lg dark:shadow-[0_18px_45px_rgba(0,0,0,0.4)]"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-[#7E8AA3]">
                        <span>{cs.industry}</span>
                        <span className="font-mono-tabular">{cs.timeframe}</span>
                      </div>
                      <h3 className="font-display text-lg font-semibold leading-snug text-slate-900 dark:text-[#F4F6FB]">
                        {cs.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A5B0C7]">
                        {cs.summary}
                      </p>
                    </div>

                    <div className="space-y-3 border-t border-slate-200 dark:border-white/10 pt-4">
                      <p className="font-mono-tabular text-sm font-semibold text-[#B45309] dark:text-[#F59E0B]">
                        {cs.metric}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-[#7E8AA3]">
                        {cs.stack.join(' · ')}
                      </p>
                    </div>
                  </SpotlightCard>
                </FloatingCard>
              </ScrollParallax>
            ))}
          </div>

          {/* Floating Testimonials Block */}
          <div className="space-y-6 pt-4">
            <ScrollReveal className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-[#F4F6FB]">
                Client Perspective
              </h3>
              <p className="text-xs text-slate-500 dark:text-[#7E8AA3]">
                Representative client feedback — verify final attribution prior to launch
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {TESTIMONIALS.map((t, idx) => (
                <FloatingCard key={t.id} floatIndex={idx + 1} floatRange={4} tiltMax={2.5}>
                  <blockquote className="flex h-full flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm dark:border-white/10 dark:bg-[#0B0E17] dark:shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
                    <p className="text-sm leading-relaxed text-slate-800 dark:text-[#F4F6FB] sm:text-base">
                      “{t.quote}”
                    </p>
                    <footer className="space-y-1 border-t border-slate-200 dark:border-white/10 pt-4">
                      <div className="text-sm font-semibold text-slate-900 dark:text-[#F4F6FB]">
                        {t.name}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-[#A5B0C7]">
                        {t.role} · {t.company}
                      </div>
                      <div className="font-mono-tabular text-xs text-[#0284C7] dark:text-[#2EC4FF] pt-1">
                        Outcome: {t.outcome}
                      </div>
                    </footer>
                  </blockquote>
                </FloatingCard>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
