import React, { useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';
import {
  EXTENDED_CAPABILITIES,
  SERVICES,
  type ServiceItem,
} from '../data/pletratechData';
import { useIsTouchDevice, useReducedMotion } from '../hooks/useReducedMotion';
import { soundEngine } from '../utils/soundEngine';
import { ServiceIcon } from './BrandIcons';
import { MaskReveal, ScrollReveal } from './MotionPrimitives';
import { SectionNetworkCanvas } from './SectionNetworkCanvas';
import { SpotlightCard } from './SpotlightCard';

interface ApproachAndServicesProps {
  onSelectServiceForContact: (serviceTitle: string) => void;
}

const ARCHITECTURE_TIERS = [
  {
    step: 'Layer 01',
    title: 'Data 360 & Identity Layer',
    detail: 'Zero-copy Snowflake, ERP master records, and governed customer consent.',
    accentLight: '#0284C7',
    accentDark: '#2EC4FF',
  },
  {
    step: 'Layer 02',
    title: 'Salesforce Multi-Cloud Core',
    detail: 'Sales, Service, Revenue Cloud CPQ, Agentforce, Field Service & MuleSoft.',
    accentLight: '#0369A1',
    accentDark: '#38BDF8',
  },
  {
    step: 'Layer 03',
    title: 'Extended Engineering Stack',
    detail: EXTENDED_CAPABILITIES.join(' · '),
    accentLight: '#B45309',
    accentDark: '#F59E0B',
  },
];

function ServicePerspectiveCard({
  service,
  index,
  onOpen,
}: {
  service: ServiceItem;
  index: number;
  onOpen: (s: ServiceItem) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hover: false });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const rawRotateX = useTransform(scrollYProgress, [0, 1], [8, 0]);
  const rawScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const rawY = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? 34 : 52, 0]);

  const smoothRotateX = useSpring(rawRotateX, { stiffness: 130, damping: 24 });
  const smoothScale = useSpring(rawScale, { stiffness: 130, damping: 24 });
  const smoothY = useSpring(rawY, { stiffness: 130, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isTouch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 7, hover: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hover: false });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1100 }}
      className={service.spanWide ? 'lg:col-span-2' : 'lg:col-span-1'}
    >
      <motion.div
        style={
          reducedMotion
            ? undefined
            : {
                rotateX: tilt.hover ? tilt.rx : smoothRotateX,
                rotateY: tilt.hover ? tilt.ry : 0,
                scale: tilt.hover ? 1.015 : smoothScale,
                y: tilt.hover ? -6 : smoothY,
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }
        }
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="h-full"
      >
        <SpotlightCard
          as="button"
          onClick={() => onOpen(service)}
          ariaLabel={`Explore ${service.title} implementation details`}
          className="h-full p-6 sm:p-7 group shadow-sm hover:shadow-md dark:shadow-[0_22px_50px_rgba(0,0,0,0.45)]"
        >
          <div className="flex h-full flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-200/80 bg-sky-50/80 text-[#0284C7] dark:border-white/10 dark:bg-[#05060A] dark:text-[#2EC4FF]">
                    <ServiceIcon id={service.id} className="h-5 w-5" />
                  </div>
                  <span className="font-mono-tabular text-xs font-medium text-[#0284C7] dark:text-[#2EC4FF]">
                    {service.index}. {service.clouds[0]}
                  </span>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 dark:text-[#7E8AA3] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B45309] dark:group-hover:text-[#F59E0B]"
                  aria-hidden="true"
                />
              </div>

              <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-[#F4F6FB]">
                {service.title}
              </h3>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A5B0C7]">
                {service.shortDesc}
              </p>
            </div>

            <div className="space-y-3 border-t border-slate-200 dark:border-white/10 pt-4">
              <p className="text-xs text-slate-500 dark:text-[#7E8AA3]">{service.clouds.join(' · ')}</p>
              <p className="text-xs font-medium text-slate-900 dark:text-[#F4F6FB]">
                Outcome:{' '}
                <span className="text-slate-600 dark:text-[#A5B0C7] font-normal">{service.outcome}</span>
              </p>
            </div>
          </div>
          {/* Bottom Cyan-to-Amber Accent Beam on Hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#0284C7] via-[#2EC4FF] to-[#F59E0B] transition-transform duration-300 group-hover:scale-x-100"
          />
        </SpotlightCard>
      </motion.div>
    </div>
  );
}

export function ApproachAndServices({ onSelectServiceForContact }: ApproachAndServicesProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [activeTier, setActiveTier] = useState<number>(1);
  const approachRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress: approachProgress } = useScroll({
    target: approachRef,
    offset: ['start end', 'center center'],
  });

  const leftX = useSpring(useTransform(approachProgress, [0, 1], [-32, 0]), {
    stiffness: 120,
    damping: 22,
  });
  const ribbonScale = useSpring(useTransform(approachProgress, [0, 1], [0.15, 1]), {
    stiffness: 120,
    damping: 24,
  });
  const tierSpread = useSpring(useTransform(approachProgress, [0, 1], [0, 1]), {
    stiffness: 110,
    damping: 22,
  });

  const tier0Y = useTransform(tierSpread, [0, 1], [20, 0]);
  const tier1Y = useTransform(tierSpread, [0, 1], [6, 0]);
  const tier2Y = useTransform(tierSpread, [0, 1], [-12, 0]);
  const tierYs = [tier0Y, tier1Y, tier2Y];

  const handleOpenService = (service: ServiceItem) => {
    soundEngine.playClick();
    setActiveService(service);
  };

  const handleDiscussService = (serviceTitle: string) => {
    soundEngine.playClick();
    setActiveService(null);
    onSelectServiceForContact(serviceTitle);
  };

  return (
    <div className="relative overflow-hidden bg-white dark:bg-[#05060A] transition-colors duration-300">
      <SectionNetworkCanvas />
      {/* Section 3: Scroll-Split Approach & 3-Layer Architecture Stack */}
      <section
        ref={approachRef}
        aria-labelledby="approach-heading"
        className="relative z-10 overflow-hidden py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <motion.div
              style={reducedMotion ? undefined : { x: leftX, willChange: 'transform' }}
              className="lg:col-span-6 space-y-5 rounded-2xl bg-white/80 dark:bg-[#05060A]/60 backdrop-blur-[2px] p-2 sm:p-4"
            >
              <p className="font-mono-tabular text-sm font-semibold tracking-wide text-[#0369A1] dark:text-[#38BDF8]">
                01. Approach
              </p>
              <MaskReveal>
                <h2
                  id="approach-heading"
                  className="font-display text-balance text-3xl font-bold tracking-tight text-[#050914] dark:text-[#F4F6FB] sm:text-4xl lg:text-[2.6rem]"
                >
                  End-to-end Salesforce implementation for digital transformation.
                </h2>
              </MaskReveal>
              <p className="text-base leading-relaxed text-[#1E293B] dark:text-[#CBD5E1]">
                Most CRM deployments fail at the seams—between quoting and ERP billing, or between customer service and live data lakes. We engineer cohesive Salesforce architectures from data model to release pipeline.
              </p>

              {/* Pletra Logo Ribbon Divider */}
              <div className="pt-2">
                <div className="h-[2px] w-full max-w-sm overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <motion.div
                    style={
                      reducedMotion
                        ? undefined
                        : { scaleX: ribbonScale, transformOrigin: 'left', willChange: 'transform' }
                    }
                    className="h-full w-full bg-gradient-to-r from-[#0284C7] via-[#2EC4FF] to-[#F59E0B]"
                  />
                </div>
              </div>
            </motion.div>

            {/* Interactive 3-Tier Depth Architecture Stack */}
            <div className="lg:col-span-6 space-y-3" style={{ perspective: 1000 }}>
              {ARCHITECTURE_TIERS.map((tier, idx) => {
                const isFocused = activeTier === idx;
                return (
                  <motion.button
                    key={tier.step}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveTier(idx);
                    }}
                    onMouseEnter={() => setActiveTier(idx)}
                    style={
                      reducedMotion
                        ? undefined
                        : {
                            y: tierYs[idx],
                            willChange: 'transform',
                          }
                    }
                    animate={
                      reducedMotion
                        ? undefined
                        : {
                            scale: isFocused ? 1.02 : 0.985,
                            x: isFocused ? -6 : 0,
                          }
                    }
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className={`w-full rounded-xl border p-5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] ${
                      isFocused
                        ? 'border-[#0284C7]/50 bg-white shadow-lg dark:border-[#2EC4FF]/50 dark:bg-[#101627] dark:shadow-[0_18px_42px_rgba(0,0,0,0.5)]'
                        : 'border-slate-200 bg-white/80 hover:border-slate-300 dark:border-white/10 dark:bg-[#0B0E17]/85 dark:hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <span
                          className={`font-mono-tabular text-xs font-medium ${
                            idx === 2
                              ? 'text-[#B45309] dark:text-[#F59E0B]'
                              : 'text-[#0284C7] dark:text-[#2EC4FF]'
                          }`}
                        >
                          {tier.step}
                        </span>
                        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F4F6FB]">
                          {tier.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-[#A5B0C7]">{tier.detail}</p>
                      </div>
                      <Layers
                        className={`h-4 w-4 shrink-0 mt-1 ${
                          isFocused
                            ? idx === 2
                              ? 'text-[#B45309] dark:text-[#F59E0B]'
                              : 'text-[#0284C7] dark:text-[#2EC4FF]'
                            : 'text-slate-400 dark:text-[#7E8AA3]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Multi-Plane 3D Perspective Services Grid */}
      <section id="services" aria-labelledby="services-heading" className="relative z-10 pb-20 sm:pb-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10">
          <ScrollReveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-slate-300/80 dark:border-white/10 pb-6 rounded-xl bg-white/75 dark:bg-transparent backdrop-blur-[2px] px-3 py-3 sm:px-4">
            <div className="space-y-2">
              <p className="font-mono-tabular text-sm font-semibold tracking-wide text-[#B45309] dark:text-[#FBBF24]">
                02. Capabilities
              </p>
              <MaskReveal>
                <h2
                  id="services-heading"
                  className="font-display text-3xl font-bold tracking-tight text-[#050914] dark:text-[#F4F6FB] sm:text-4xl"
                >
                  Salesforce Clouds &amp; Enterprise Engineering
                </h2>
              </MaskReveal>
            </div>
            <p className="max-w-md text-sm text-[#1E293B] dark:text-[#CBD5E1]">
              Select any practice area to inspect architecture deliverables and request a scoping session.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <ServicePerspectiveCard
                key={service.id}
                service={service}
                index={idx}
                onOpen={handleOpenService}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Animated Service Specification Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 dark:bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setActiveService(null)}
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white dark:border-white/15 dark:bg-[#0B0E17] p-6 sm:p-8 shadow-2xl space-y-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-mono-tabular text-xs text-[#0284C7] dark:text-[#2EC4FF]">
                    {activeService.index}. Service Architecture
                  </p>
                  <h3
                    id="service-modal-title"
                    className="font-display text-2xl font-bold text-slate-900 dark:text-[#F4F6FB]"
                  >
                    {activeService.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  aria-label="Close service details"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:text-[#A5B0C7] dark:hover:border-white/25 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A5B0C7]">
                {activeService.shortDesc}
              </p>

              <div className="space-y-2.5">
                <h4 className="text-xs font-semibold tracking-wide text-slate-900 dark:text-[#F4F6FB]">
                  Key Implementation Deliverables
                </h4>
                <ul className="space-y-2">
                  {activeService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-[#A5B0C7]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7] dark:text-[#2EC4FF]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-[#05060A] p-4 space-y-1">
                <p className="text-xs font-medium text-[#B45309] dark:text-[#F59E0B]">
                  Covered Platform Scope
                </p>
                <p className="text-xs text-slate-600 dark:text-[#A5B0C7]">
                  {activeService.clouds.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-medium text-slate-700 hover:text-slate-950 dark:border-white/15 dark:text-[#A5B0C7] dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleDiscussService(activeService.title)}
                  className="rounded-lg bg-[#2EC4FF] px-5 py-2.5 text-xs font-semibold text-[#05060A] hover:bg-[#5CD2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF]"
                >
                  Discuss {activeService.title}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
