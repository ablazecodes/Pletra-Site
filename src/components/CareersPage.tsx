import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Link2,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CAREER_OPENINGS,
  CAREER_PERKS,
  type CareerOpening,
} from '../data/pletratechData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { soundEngine } from '../utils/soundEngine';
import { MagneticButton } from './MagneticButton';
import { FloatingCard, MaskReveal, ScrollReveal } from './MotionPrimitives';
import { OrbitalFieldCanvas } from './OrbitalFieldCanvas';
import { SectionNetworkCanvas } from './SectionNetworkCanvas';
import { SpotlightCard } from './SpotlightCard';

const LOCATIONS = ['All Locations', 'Pune, India', 'Brussels, Belgium', 'Pune / Hybrid'] as const;

export function CareersPage() {
  const [selectedLocation, setSelectedLocation] = useState<(typeof LOCATIONS)[number]>('All Locations');
  const [applyingRole, setApplyingRole] = useState<CareerOpening | null>(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    resumeUrl: '',
    note: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [refId, setRefId] = useState('');
  const reducedMotion = useReducedMotion();

  const filteredRoles = useMemo(() => {
    if (selectedLocation === 'All Locations') return CAREER_OPENINGS;
    return CAREER_OPENINGS.filter((r) => r.location === selectedLocation);
  }, [selectedLocation]);

  const openApplyModal = (role: CareerOpening) => {
    soundEngine.playClick();
    setApplyingRole(role);
    setStatus('idle');
    setMessage('');
    setFormState({
      name: '',
      email: '',
      phone: '',
      resumeUrl: '',
      note: `Applying for ${role.title} (${role.location}). Relevant experience:`,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      setStatus('error');
      setMessage('Please enter your full name and a valid email address.');
      return;
    }

    const trimmedResume = formState.resumeUrl.trim();
    if (!trimmedResume || !/^https?:\/\/\S+$/i.test(trimmedResume)) {
      setStatus('error');
      setMessage('Please provide a valid Resume / CV link starting with https:// or http:// (e.g. Google Drive, Dropbox, or LinkedIn).');
      return;
    }

    setStatus('submitting');
    setMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          phone: formState.phone,
          lookingFor: 'Job',
          resumeUrl: trimmedResume,
          requirement: `[Role: ${applyingRole?.title ?? 'General'}] [Resume: ${trimmedResume}] ${formState.note}`,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data?.ok) {
        throw new Error(data?.error || 'Unable to submit application right now.');
      }
      setStatus('success');
      setRefId(data.referenceId || 'PT-CAREER');
      setMessage(data.message || 'Your application and resume link have been logged with our hiring team.');
    } catch (err) {
      setStatus('error');
      setMessage(
        err instanceof Error
          ? err.message
          : 'Network error while submitting. Please email info@pletratech.com.'
      );
    }
  };

  return (
    <div className="relative overflow-hidden bg-white dark:bg-[#05060A] transition-colors duration-300">
      {/* Animated Careers Hero */}
      <section className="relative overflow-hidden border-b border-sky-200/80 dark:border-white/10 py-20 sm:py-28">
        <OrbitalFieldCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-white/82 via-white/62 to-white/90 dark:from-[#05060A]/80 dark:via-[#05060A]/60 dark:to-[#05060A]/88"
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-6">
            <MaskReveal immediate>
              <p className="font-mono-tabular text-sm font-semibold tracking-wide text-[#B45309] dark:text-[#FBBF24]">
                Careers at PletraTech · Pune · Brussels · New York
              </p>
            </MaskReveal>
            <MaskReveal immediate delay={0.08}>
              <h1 className="font-display text-balance text-4xl font-bold tracking-tight text-[#050914] dark:text-[#F4F6FB] sm:text-5xl">
                Build enterprise Salesforce &amp; Agentforce architectures that global teams rely on
              </h1>
            </MaskReveal>
            <MaskReveal immediate delay={0.16}>
              <p className="text-base leading-relaxed text-[#1E293B] dark:text-[#CBD5E1] sm:text-lg">
                Join 100+ certified architects, Apex/LWC engineers, CPQ specialists, and technical trainers shipping multi-cloud systems across North America, Europe, and India.
              </p>
            </MaskReveal>
            <div className="pt-2">
              <MagneticButton href="#open-roles" variant="primary">
                View Open Positions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          {/* 4 Floating Culture & Perks Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CAREER_PERKS.map((perk, idx) => (
              <FloatingCard key={perk.index} floatIndex={idx} floatRange={5} tiltMax={3}>
                <SpotlightCard className="h-full p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular text-xs font-semibold text-[#0369A1] dark:text-[#38BDF8]">
                      {perk.index}
                    </span>
                    <Sparkles className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-lg font-semibold text-[#050914] dark:text-[#F4F6FB]">
                    {perk.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A5B0C7]">
                    {perk.detail}
                  </p>
                </SpotlightCard>
              </FloatingCard>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles Section with Interactive Filter & Animated Cards */}
      <section id="open-roles" className="relative overflow-hidden py-20 sm:py-24">
        <SectionNetworkCanvas />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10">
          <ScrollReveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 dark:border-white/10 pb-6">
            <div className="space-y-2">
              <p className="font-mono-tabular text-sm font-semibold text-[#0369A1] dark:text-[#38BDF8]">
                Open Positions (3)
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#050914] dark:text-[#F4F6FB] sm:text-4xl">
                Current openings at PletraTech
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600 dark:text-[#A5B0C7]">
              Apply directly with your Resume / CV link. Our recruiting team responds across Pune and Brussels hubs.
            </p>
          </ScrollReveal>

          {/* Wrapping Location Filter Buttons (zero horizontal scrollbar) */}
          <div role="tablist" aria-label="Filter open roles by location" className="flex flex-wrap gap-2">
            {LOCATIONS.map((loc) => {
              const selected = loc === selectedLocation;
              return (
                <button
                  key={loc}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedLocation(loc);
                  }}
                  className={`relative min-h-[42px] rounded-lg px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] ${
                    selected
                      ? 'text-white dark:text-[#05060A] font-semibold'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0284C7] dark:border-white/10 dark:bg-[#0B0E17] dark:text-[#A5B0C7] dark:hover:border-[#2EC4FF]/45'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="career-location-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[#0284C7] dark:bg-[#2EC4FF] shadow-[0_6px_18px_rgba(2,132,199,0.28)] dark:shadow-none"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{loc}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedLocation}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-3"
            >
              {filteredRoles.map((role, idx) => (
                <FloatingCard key={role.id} floatIndex={idx} floatRange={4} tiltMax={2.5} className="h-full">
                  <SpotlightCard className="h-full p-6 sm:p-7 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-mono-tabular font-semibold text-[#0369A1] dark:text-[#38BDF8]">
                          {role.department}
                        </span>
                        <span className="font-mono-tabular text-[#B45309] dark:text-[#F59E0B]">
                          {role.experience} · {role.type}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#050914] dark:text-[#F4F6FB]">
                        {role.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A5B0C7]">
                        {role.summary}
                      </p>

                      <p className="text-xs text-slate-500 dark:text-[#7E8AA3]">
                        Key requirements:{' '}
                        <span className="text-slate-800 dark:text-[#CBD5E1]">{role.skills.join(' · ')}</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-200 dark:border-white/10 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-[#CBD5E1]">
                        <MapPin className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#2EC4FF]" aria-hidden="true" />
                        {role.location}
                      </span>

                      <button
                        type="button"
                        onClick={() => openApplyModal(role)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0369A1] dark:bg-[#2EC4FF] dark:text-[#05060A] dark:hover:bg-[#5CD2FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF]"
                      >
                        <span>Apply Now</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </SpotlightCard>
                </FloatingCard>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Role Application Modal with Resume Link Field */}
      <AnimatePresence>
        {applyingRole && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="career-apply-title"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 dark:bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setApplyingRole(null)}
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
              className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white dark:border-white/15 dark:bg-[#0B0E17] p-6 sm:p-8 shadow-2xl space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold text-[#0369A1] dark:text-[#38BDF8]">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{applyingRole.location}</span>
                  </p>
                  <h3 id="career-apply-title" className="font-display text-xl font-bold text-[#050914] dark:text-[#F4F6FB]">
                    {applyingRole.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setApplyingRole(null)}
                  aria-label="Close application form"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-950 dark:border-white/10 dark:text-[#A5B0C7] dark:hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {status === 'success' ? (
                <div className="space-y-4 py-4">
                  <div className="flex items-center gap-2.5 text-[#0284C7] dark:text-[#2EC4FF]">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <p className="font-display text-lg font-bold text-[#050914] dark:text-[#F4F6FB]">
                      Application Logged
                    </p>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-[#A5B0C7]">
                    {message} Reference ID:{' '}
                    <span className="font-mono-tabular font-semibold text-[#050914] dark:text-[#F4F6FB]">
                      {refId}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setApplyingRole(null)}
                    className="rounded-lg bg-[#0284C7] px-4 py-2 text-xs font-semibold text-white dark:bg-[#2EC4FF] dark:text-[#05060A]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label htmlFor="apply-name" className="block text-xs font-medium text-[#050914] dark:text-[#F4F6FB]">
                        Full Name *
                      </label>
                      <input
                        id="apply-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Priya Kulkarni"
                        className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-white/15 dark:bg-[#05060A] dark:text-[#F4F6FB]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="apply-email" className="block text-xs font-medium text-[#050914] dark:text-[#F4F6FB]">
                        Email *
                      </label>
                      <input
                        id="apply-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="priya@example.com"
                        className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-white/15 dark:bg-[#05060A] dark:text-[#F4F6FB]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="apply-resume" className="block text-xs font-medium text-[#050914] dark:text-[#F4F6FB]">
                      Resume / CV Link (Google Drive, Dropbox, LinkedIn PDF) *
                    </label>
                    <div className="relative">
                      <Link2
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0284C7] dark:text-[#2EC4FF]"
                        aria-hidden="true"
                      />
                      <input
                        id="apply-resume"
                        type="url"
                        required
                        value={formState.resumeUrl}
                        onChange={(e) => setFormState({ ...formState, resumeUrl: e.target.value })}
                        placeholder="https://drive.google.com/file/d/..."
                        className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-slate-50 pl-9 pr-3 py-2 text-sm text-slate-900 dark:border-white/15 dark:bg-[#05060A] dark:text-[#F4F6FB]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="apply-phone" className="block text-xs font-medium text-[#050914] dark:text-[#F4F6FB]">
                      Phone Number
                    </label>
                    <input
                      id="apply-phone"
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="+91 ... / +32 ..."
                      className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-white/15 dark:bg-[#05060A] dark:text-[#F4F6FB]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="apply-note" className="block text-xs font-medium text-[#050914] dark:text-[#F4F6FB]">
                      Experience &amp; Certifications Summary *
                    </label>
                    <textarea
                      id="apply-note"
                      rows={3}
                      required
                      value={formState.note}
                      onChange={(e) => setFormState({ ...formState, note: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-white/15 dark:bg-[#05060A] dark:text-[#F4F6FB]"
                    />
                  </div>

                  {status === 'error' && message && (
                    <p className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{message}</span>
                    </p>
                  )}

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setApplyingRole(null)}
                      className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 dark:border-white/15 dark:text-[#A5B0C7]"
                    >
                      Cancel
                    </button>
                    <MagneticButton type="submit" variant="primary" disabled={status === 'submitting'}>
                      {status === 'submitting' ? 'Submitting...' : 'Submit Application'}
                    </MagneticButton>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
