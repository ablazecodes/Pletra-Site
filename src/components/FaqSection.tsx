import React, { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQS } from '../data/pletratechData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { soundEngine } from '../utils/soundEngine';
import { MaskReveal, ScrollReveal } from './MotionPrimitives';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reducedMotion = useReducedMotion();

  const handleToggle = (id: string) => {
    soundEngine.playClick();
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      buttonRefs.current[(index + 1) % FAQS.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      buttonRefs.current[(index - 1 + FAQS.length) % FAQS.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      buttonRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      buttonRefs.current[FAQS.length - 1]?.focus();
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-slate-200 dark:border-white/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-4 space-y-3">
            <p className="font-mono-tabular text-sm font-semibold tracking-wide text-[#0369A1] dark:text-[#38BDF8]">
              08. Frequently Asked Questions
            </p>
            <MaskReveal>
              <h2
                id="faq-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#050914] dark:text-[#F4F6FB] sm:text-4xl"
              >
                Clear answers before you scope
              </h2>
            </MaskReveal>
            <p className="text-sm leading-relaxed text-[#1E293B] dark:text-[#CBD5E1]">
              Architecture governance, timelines, supported clouds, and how our teams collaborate across time zones.
            </p>
          </ScrollReveal>

          <ScrollReveal
            delay={0.08}
            className="lg:col-span-8 divide-y divide-slate-200 dark:divide-white/10 border-y border-slate-200 dark:border-white/10"
          >
            {FAQS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const btnId = `faq-btn-${item.id}`;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      ref={(el) => {
                        buttonRefs.current[idx] = el;
                      }}
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(item.id)}
                      onKeyDown={(e) => handleKeyDown(e, idx)}
                      className="flex w-full min-h-[56px] items-center justify-between gap-4 py-5 text-left text-base font-medium text-slate-900 hover:text-[#0284C7] dark:text-[#F4F6FB] dark:hover:text-[#2EC4FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] rounded"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 dark:text-[#7E8AA3] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0284C7] dark:text-[#2EC4FF]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={reducedMotion ? false : { opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="pb-6 pr-6 text-sm leading-relaxed text-slate-600 dark:text-[#A5B0C7]"
                      >
                        {item.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
