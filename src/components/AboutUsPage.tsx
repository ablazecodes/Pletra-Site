import { useState } from 'react';
import { ArrowRight, Building2, Globe2, MapPin, Phone, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ABOUT_MILESTONES,
  CONTACT_OFFICES,
  LEADERSHIP,
  STATS,
} from '../data/pletratechData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useRouter } from '../hooks/useRouter';
import { soundEngine } from '../utils/soundEngine';
import {
  StatCertifiedIcon,
  StatProjectsIcon,
  StatSatisfactionIcon,
} from './BrandIcons';
import { MagneticButton } from './MagneticButton';
import { FloatingCard, MaskReveal, ScrollParallax, ScrollReveal } from './MotionPrimitives';
import { OrbitalFieldCanvas } from './OrbitalFieldCanvas';
import { SectionNetworkCanvas } from './SectionNetworkCanvas';
import { SpotlightCard } from './SpotlightCard';

const WHEEL_SEGMENTS = [
  {
    id: 'sales',
    label: 'Sales',
    detail: 'Pipeline intelligence, territory orchestration, and enterprise revenue velocity.',
  },
  {
    id: 'service',
    label: 'Service',
    detail: 'Omni-channel case deflection, SLA routing, and unified customer desks.',
  },
  {
    id: 'revenue',
    label: 'Revenue',
    detail: 'Revenue Cloud CPQ, tiered subscriptions, and quote-to-cash billing.',
  },
  {
    id: 'experience',
    label: 'Customer Experience',
    detail: 'Connected partner, broker, and self-service Experience Cloud portals.',
  },
  {
    id: 'operations',
    label: 'Order & Operations',
    detail: 'MuleSoft ERP synchronization, Field Service dispatch, and asset lifecycles.',
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    detail: 'Agentforce agents grounded in Data 360 with deterministic guardrails.',
  },
];

export function AboutUsPage() {
  const { navigate } = useRouter();
  const reducedMotion = useReducedMotion();
  const [activeWheelIdx, setActiveWheelIdx] = useState(0);
  const currentSegment = WHEEL_SEGMENTS[activeWheelIdx];

  return (
    <div className="relative overflow-hidden bg-white dark:bg-[#05060A] transition-colors duration-300">
      {/* Animated Hero + Business Transformation Wheel */}
      <section className="relative overflow-hidden border-b border-sky-200/80 dark:border-white/10 py-20 sm:py-28">
        <SectionNetworkCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-white/85 via-white/70 to-white/90 dark:from-[#05060A]/80 dark:via-[#05060A]/65 dark:to-[#05060A]/88"
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <MaskReveal immediate>
                <p className="font-mono-tabular text-sm font-semibold tracking-wide text-[#0369A1] dark:text-[#38BDF8]">
                  About PletraTech · Est. 2018
                </p>
              </MaskReveal>
              <MaskReveal immediate delay={0.08}>
                <h1 className="font-display text-balance text-4xl font-bold tracking-tight text-[#050914] dark:text-[#F4F6FB] sm:text-5xl">
                  PletraTech: Your Business Transformation Partner
                </h1>
              </MaskReveal>
              <MaskReveal immediate delay={0.16}>
                <p className="text-base leading-relaxed text-[#1E293B] dark:text-[#CBD5E1] sm:text-lg">
                  PletraTech brings certified Salesforce, AI, and data engineering expertise across Sales, Service, Revenue, Order &amp; Operations, and Customer Experience—delivered seamlessly from coordinated hubs in the USA, Belgium, and India.
                </p>
              </MaskReveal>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton onClick={() => navigate('/contact-us')} variant="primary">
                  Talk to our leadership team
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                <MagneticButton onClick={() => navigate('/careers-pletra-technologies')} variant="secondary">
                  Explore Careers
                </MagneticButton>
              </div>
            </div>

            {/* Modern Animated Business Transformation Wheel */}
            <div className="lg:col-span-6 flex flex-col items-center gap-6">
              <div className="relative flex w-full max-w-[440px] aspect-square items-center justify-center rounded-full border border-sky-200/80 bg-white/85 dark:border-white/10 dark:bg-[#0B0E17]/80 p-6 shadow-xl backdrop-blur-md">
                {!reducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                    className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-[#0284C7]/45 dark:border-[#2EC4FF]/40"
                  />
                )}

                <div className="relative z-10 flex flex-col items-center text-center space-y-3 max-w-[230px]">
                  <span className="font-mono-tabular text-xs font-semibold text-[#B45309] dark:text-[#F59E0B]">
                    Salesforce · AI · Data
                  </span>
                  <h2 className="font-display text-xl font-bold text-[#050914] dark:text-[#F4F6FB]">
                    {currentSegment.label}
                  </h2>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-[#A5B0C7]">
                    {currentSegment.detail}
                  </p>
                </div>

                {/* 6 Interactive Orbital Nodes */}
                {WHEEL_SEGMENTS.map((seg, idx) => {
                  const angle = (idx * 60 - 90) * (Math.PI / 180);
                  const radiusPct = 42;
                  const leftPct = 50 + Math.cos(angle) * radiusPct;
                  const topPct = 50 + Math.sin(angle) * radiusPct;
                  const isActive = idx === activeWheelIdx;

                  return (
                    <button
                      key={seg.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setActiveWheelIdx(idx);
                      }}
                      style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] ${
                        isActive
                          ? 'z-20 scale-110 bg-[#0284C7] text-white shadow-lg dark:bg-[#2EC4FF] dark:text-[#05060A]'
                          : 'z-10 border border-sky-200 bg-white text-slate-800 hover:border-[#0284C7] dark:border-white/15 dark:bg-[#05060A] dark:text-[#CBD5E1]'
                      }`}
                    >
                      {seg.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 3 Floating KPI Proof Cards */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STATS.map((stat, idx) => (
              <FloatingCard key={stat.id} floatIndex={idx} floatRange={4} tiltMax={3}>
                <div className="flex h-full items-center justify-between gap-4 rounded-xl border border-sky-200 bg-white/90 p-6 shadow-sm dark:border-white/15 dark:bg-[#0B0E17]/90">
                  <div>
                    <p className="font-mono-tabular text-3xl font-bold text-[#050914] dark:text-[#F4F6FB]">
                      {stat.target}
                      <span className={idx === 1 ? 'text-[#B45309] dark:text-[#F59E0B]' : 'text-[#0284C7] dark:text-[#2EC4FF]'}>
                        {stat.suffix}
                      </span>
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold text-[#050914] dark:text-[#F4F6FB]">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-[#A5B0C7]">{stat.detail}</p>
                  </div>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-[#0284C7] dark:border-white/10 dark:bg-[#05060A] dark:text-[#2EC4FF]">
                    {idx === 0 ? (
                      <StatProjectsIcon className="h-7 w-7" />
                    ) : idx === 1 ? (
                      <StatSatisfactionIcon className="h-7 w-7" />
                    ) : (
                      <StatCertifiedIcon className="h-7 w-7" />
                    )}
                  </div>
                </div>
              </FloatingCard>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Milestones */}
      <section className="relative overflow-hidden py-20 sm:py-24">
        <OrbitalFieldCanvas />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-16">
          <ScrollReveal className="space-y-3">
            <p className="font-mono-tabular text-sm font-semibold text-[#0369A1] dark:text-[#38BDF8]">
              Leadership &amp; Journey
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#050914] dark:text-[#F4F6FB] sm:text-4xl">
              Founded by practitioners, scaled for enterprise delivery
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {LEADERSHIP.map((leader, idx) => (
              <FloatingCard key={leader.name} floatIndex={idx} floatRange={5} tiltMax={3}>
                <SpotlightCard className="h-full p-6 sm:p-8 shadow-sm">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tabular text-xs font-semibold text-[#B45309] dark:text-[#F59E0B]">
                        {leader.role}
                      </span>
                      <Sparkles className="h-4 w-4 text-[#0284C7] dark:text-[#2EC4FF]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#050914] dark:text-[#F4F6FB]">
                      {leader.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A5B0C7]">
                      {leader.bio}
                    </p>
                  </div>
                </SpotlightCard>
              </FloatingCard>
            ))}
          </div>

          {/* 4-Step Animated Timeline */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_MILESTONES.map((m, idx) => (
              <ScrollParallax key={m.year} offset={idx % 2 === 0 ? 10 : -10} className="h-full">
                <FloatingCard floatIndex={idx + 1} floatRange={4} tiltMax={2.5} className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white/95 p-6 shadow-sm dark:border-white/10 dark:bg-[#0B0E17]/95 space-y-3">
                    <span className="font-mono-tabular text-2xl font-bold text-[#0284C7] dark:text-[#2EC4FF]">
                      {m.year}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-[#050914] dark:text-[#F4F6FB]">
                      {m.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A5B0C7]">
                      {m.detail}
                    </p>
                  </div>
                </FloatingCard>
              </ScrollParallax>
            ))}
          </div>

          {/* Global Delivery Hubs */}
          <div className="space-y-8 pt-6">
            <div className="flex items-center gap-2.5">
              <Globe2 className="h-5 w-5 text-[#0284C7] dark:text-[#2EC4FF]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[#050914] dark:text-[#F4F6FB]">
                Three Global Delivery Hubs
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {CONTACT_OFFICES.map((office, idx) => (
                <FloatingCard key={office.region} floatIndex={idx} floatRange={4} tiltMax={3}>
                  <SpotlightCard className="h-full p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tabular text-xs font-semibold text-[#0369A1] dark:text-[#38BDF8]">
                        {office.region} · {office.timezone}
                      </span>
                      <Building2 className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#050914] dark:text-[#F4F6FB]">
                      {office.city}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-[#A5B0C7]">{office.focus}</p>
                    <div className="space-y-2 border-t border-slate-200 dark:border-white/10 pt-3 text-xs text-slate-600 dark:text-[#A5B0C7]">
                      <p className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0284C7] dark:text-[#2EC4FF]" aria-hidden="true" />
                        <span>{office.address}</span>
                      </p>
                      <p className="flex items-center gap-2 font-mono-tabular">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-[#B45309] dark:text-[#F59E0B]" aria-hidden="true" />
                        <a href={office.href} className="hover:underline">
                          {office.phone}
                        </a>
                      </p>
                    </div>
                  </SpotlightCard>
                </FloatingCard>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
