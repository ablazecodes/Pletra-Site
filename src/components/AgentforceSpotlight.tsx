import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Database,
  GitBranch,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';
import { AGENTFORCE_SCENARIOS } from '../data/pletratechData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { soundEngine } from '../utils/soundEngine';
import { MaskReveal, ScrollReveal } from './MotionPrimitives';
import { AgentforceMatrixCanvas } from './AgentforceMatrixCanvas';

const FLOW_STAGES = [
  { label: '01. Request', icon: MessageSquare },
  { label: '02. Data 360 Grounding', icon: Database },
  { label: '03. Guardrailed Action', icon: ShieldCheck },
  { label: '04. Warm Handoff', icon: UserCheck },
];

export function AgentforceSpotlight() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedId, setSelectedId] = useState(AGENTFORCE_SCENARIOS[0].id);
  const [activeStage, setActiveStage] = useState(0);
  const [imgError, setImgError] = useState(false);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.03, 1.14]);
  const cyanPlaneY = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const amberPlaneY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const consoleY = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [32, 0, -24]), {
    stiffness: 110,
    damping: 24,
  });

  const scenario =
    AGENTFORCE_SCENARIOS.find((s) => s.id === selectedId) ?? AGENTFORCE_SCENARIOS[0];

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % FLOW_STAGES.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [reducedMotion, selectedId]);

  const handleSelectScenario = (id: string) => {
    soundEngine.playClick();
    setSelectedId(id);
    setActiveStage(0);
  };

  const signalProgress = (activeStage + 1) / FLOW_STAGES.length;

  return (
    <section
      ref={sectionRef}
      id="agentforce"
      aria-labelledby="agentforce-heading"
      className="relative overflow-hidden border-y border-sky-200/80 dark:border-white/10 bg-[#F0F7FF] dark:bg-[#05060A] py-20 sm:py-28 transition-colors duration-300"
    >
      {/* Full-bleed scroll-zoom architectural data backdrop */}
      {!imgError && (
        <motion.img
          src="/src/assets/images/agentforce_data_backdrop_1796887209181.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          style={reducedMotion ? undefined : { y: bgY, scale: bgScale, willChange: 'transform' }}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-22 dark:opacity-55"
        />
      )}

      {/* Drifting ambient dual-tone Pletra planes */}
      {!reducedMotion && (
        <>
          <motion.div
            aria-hidden="true"
            style={{ y: cyanPlaneY }}
            className="pointer-events-none absolute -left-16 top-16 z-[1] h-80 w-80 rounded-full bg-[#2EC4FF]/25 dark:bg-[#2EC4FF]/18 blur-[90px]"
          />
          <motion.div
            aria-hidden="true"
            style={{ y: amberPlaneY }}
            className="pointer-events-none absolute -right-16 bottom-12 z-[1] h-80 w-80 rounded-full bg-[#F59E0B]/22 dark:bg-[#F59E0B]/16 blur-[95px]"
          />
        </>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-white/82 via-white/52 to-white/84 dark:from-[#05060A]/76 dark:via-[#05060A]/42 dark:to-[#05060A]/80"
      />

      {/* Live interactive neural pulse matrix synced with active Agentforce stage */}
      <AgentforceMatrixCanvas activeStage={activeStage} />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
        <ScrollReveal className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono-tabular text-sm font-semibold tracking-wide text-[#0369A1] dark:text-[#38BDF8]">
              03. Agentforce &amp; Data 360
            </p>
            <MaskReveal>
              <h2
                id="agentforce-heading"
                className="font-display text-balance text-3xl font-bold tracking-tight text-[#050914] dark:text-[#F4F6FB] sm:text-4xl lg:text-[2.65rem]"
              >
                AI agents grounded in your own CRM, pricing, and operational data.
              </h2>
            </MaskReveal>
          </div>
          <div className="lg:col-span-5 space-y-3">
            <p className="text-base leading-relaxed text-[#1E293B] dark:text-[#CBD5E1]">
              Generic chatbots hallucinate because they lack live business context. We anchor Agentforce directly to your Salesforce permissions, Data 360 zero-copy tables, and deterministic Apex guardrails—with seamless human handoffs.
            </p>
          </div>
        </ScrollReveal>

        {/* Scenario Switcher + Replay Button */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Agentforce workflow examples"
            className="flex flex-wrap gap-2"
          >
            {AGENTFORCE_SCENARIOS.map((item) => {
              const selected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => handleSelectScenario(item.id)}
                  className={`relative min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] ${
                    selected
                      ? 'text-white dark:text-[#05060A] font-semibold'
                      : 'border border-slate-300 bg-white text-slate-700 hover:border-[#0284C7] dark:border-white/15 dark:bg-[#0B0E17]/90 dark:text-[#A5B0C7] dark:hover:border-[#2EC4FF]/45 dark:hover:text-[#F4F6FB]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="agentforce-scenario-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[#0284C7] dark:bg-[#2EC4FF] shadow-[0_6px_18px_rgba(2,132,199,0.28)] dark:shadow-none"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setActiveStage(0);
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:border-[#B45309] dark:border-white/15 dark:bg-[#0B0E17]/90 dark:text-[#A5B0C7] dark:hover:border-[#F59E0B]/50 dark:hover:text-[#F4F6FB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#B45309] dark:text-[#F59E0B]" aria-hidden="true" />
            <span>Replay Flow</span>
          </button>
        </div>

        {/* Scroll-Parallax Kinetic Signal Pipeline Console */}
        <motion.div
          style={reducedMotion ? undefined : { y: consoleY, willChange: 'transform' }}
          className="rounded-2xl border border-slate-200 bg-white/95 shadow-xl dark:border-white/15 dark:bg-[#0B0E17]/95 dark:shadow-[0_28px_70px_rgba(0,0,0,0.6)] p-6 sm:p-8 backdrop-blur-md space-y-8"
        >
          {/* Continuous Signal Rail */}
          <div className="space-y-3">
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10" aria-hidden="true">
              <motion.div
                animate={{ scaleX: reducedMotion ? 1 : signalProgress }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-gradient-to-r from-[#0284C7] via-[#2EC4FF] to-[#F59E0B]"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {FLOW_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const isActive = !reducedMotion && activeStage === idx;
                const isCompleted = !reducedMotion && idx < activeStage;
                return (
                  <button
                    key={stage.label}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveStage(idx);
                    }}
                    className={`relative flex items-center gap-3 overflow-hidden rounded-xl border p-3.5 text-left transition-[border-color,background-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] ${
                      isActive
                        ? 'border-[#0284C7] bg-sky-50 -translate-y-1 shadow-sm dark:border-[#2EC4FF]/85 dark:bg-[#111B30] dark:shadow-[0_8px_24px_rgba(46,196,255,0.16)]'
                        : isCompleted
                          ? 'border-amber-500/40 bg-amber-50/60 dark:border-[#F59E0B]/35 dark:bg-[#0A101D]'
                          : 'border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-white/10 dark:bg-[#05060A]/80 dark:hover:border-white/25'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive
                          ? 'text-[#0284C7] dark:text-[#2EC4FF]'
                          : isCompleted
                            ? 'text-[#B45309] dark:text-[#F59E0B]'
                            : 'text-slate-400 dark:text-[#7E8AA3]'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`font-mono-tabular text-xs font-medium ${
                        isActive || isCompleted
                          ? 'text-slate-900 dark:text-[#F4F6FB]'
                          : 'text-slate-600 dark:text-[#A5B0C7]'
                      }`}
                    >
                      {stage.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grounded Data + Staggered Reasoning Detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={scenario.id}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-5 space-y-5 border-b border-slate-200 dark:border-white/10 pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
                <div className="space-y-2">
                  <p className="font-mono-tabular text-xs text-[#0284C7] dark:text-[#2EC4FF]">
                    Trigger Input
                  </p>
                  <p className="text-sm leading-relaxed text-slate-900 dark:text-[#F4F6FB]">
                    {scenario.userPrompt}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="font-mono-tabular text-xs text-slate-500 dark:text-[#7E8AA3]">
                    Grounded Data Sources
                  </p>
                  <p className="text-sm text-slate-600 dark:text-[#A5B0C7]">
                    {scenario.dataSources.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-2.5">
                  <p className="font-mono-tabular text-xs text-[#0284C7] dark:text-[#2EC4FF]">
                    Deterministic Reasoning &amp; Actions
                  </p>
                  <ul className="space-y-2">
                    {scenario.agentActions.map((act, i) => (
                      <motion.li
                        key={act}
                        initial={reducedMotion ? false : { opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.22, delay: reducedMotion ? 0 : i * 0.08 }}
                        className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-[#A5B0C7]"
                      >
                        <ArrowRight
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-[#0284C7] dark:text-[#2EC4FF]"
                          aria-hidden="true"
                        />
                        <span>{act}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-slate-200 dark:border-white/10 pt-5">
                  <div className="rounded-lg border border-sky-200 bg-sky-50/70 dark:border-[#2EC4FF]/20 dark:bg-[#05060A]/70 p-4 space-y-1.5">
                    <p className="font-mono-tabular text-xs text-[#0284C7] dark:text-[#2EC4FF]">
                      Verified Output
                    </p>
                    <p className="text-sm text-slate-900 dark:text-[#F4F6FB]">
                      {scenario.systemResponse}
                    </p>
                  </div>
                  <div className="rounded-lg border border-amber-200 bg-amber-50/70 dark:border-[#F59E0B]/25 dark:bg-[#05060A]/70 p-4 space-y-1.5">
                    <p className="flex items-center gap-1.5 font-mono-tabular text-xs text-[#B45309] dark:text-[#F59E0B]">
                      <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Escalation Guardrail</span>
                    </p>
                    <p className="text-sm text-slate-600 dark:text-[#A5B0C7]">
                      {scenario.handoffRule}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
