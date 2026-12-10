import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, Phone } from 'lucide-react';
import { CONTACT_OFFICES } from '../data/pletratechData';
import { soundEngine } from '../utils/soundEngine';
import { MagneticButton } from './MagneticButton';
import { FloatingCard, MaskReveal, ScrollReveal } from './MotionPrimitives';
import { OrbitalFieldCanvas } from './OrbitalFieldCanvas';

type LookingForOption = 'Service' | 'Job' | 'Other';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  lookingFor: LookingForOption;
  requirement: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  requirement?: string;
}

interface DiscoveryCallSectionProps {
  prefillRequirement: string;
}

export function DiscoveryCallSection({ prefillRequirement }: DiscoveryCallSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    lookingFor: 'Service',
    requirement: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState<string>('');
  const [referenceId, setReferenceId] = useState<string>('');

  useEffect(() => {
    if (prefillRequirement) {
      setValues((prev) => ({
        ...prev,
        lookingFor: 'Service',
        requirement: prefillRequirement,
      }));
      setStatus('idle');
      setErrors((prev) => ({ ...prev, requirement: undefined }));
    }
  }, [prefillRequirement]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid work email address.';
    }
    if (values.phone.trim() && !/^[+\d\s().-]{7,20}$/.test(values.phone.trim())) {
      next.phone = 'Please enter a valid phone number including country code.';
    }
    if (values.requirement.trim().length < 10) {
      next.requirement = 'Please share a brief summary of your project or inquiry (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('submitting');
    setServerMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await response.json();
      if (!response.ok || !data?.ok) {
        throw new Error(data?.error || 'Unable to submit request right now.');
      }

      setStatus('success');
      setReferenceId(data.referenceId || 'PT-RECEIVED');
      setServerMessage(data.message || 'Your discovery call request has been received.');
    } catch (err) {
      setStatus('error');
      setServerMessage(
        err instanceof Error
          ? err.message
          : 'Network error while submitting. Please email info@pletratech.com directly.'
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-sky-200/80 dark:border-white/10 bg-[#F0F7FF] dark:bg-[#0B0E17]/60 py-20 sm:py-28 transition-colors duration-300"
    >
      <OrbitalFieldCanvas />
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Context & Direct Offices */}
          <ScrollReveal className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="font-mono-tabular text-sm font-semibold tracking-wide text-[#0369A1] dark:text-[#38BDF8]">
                09. Start the Conversation
              </p>
              <MaskReveal>
                <h2
                  id="contact-heading"
                  className="font-display text-balance text-3xl font-bold tracking-tight text-[#050914] dark:text-[#F4F6FB] sm:text-4xl"
                >
                  Book a free discovery call
                </h2>
              </MaskReveal>
              <p className="text-base leading-relaxed text-[#1E293B] dark:text-[#CBD5E1]">
                Speak directly with a certified Salesforce solution architect—no generic sales scripts. Share your target clouds, timelines, or integration bottlenecks.
              </p>
            </div>

            <div className="space-y-5 border-t border-slate-200 dark:border-white/10 pt-6">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-[#0284C7] dark:text-[#2EC4FF] shrink-0" aria-hidden="true" />
                <a
                  href="mailto:info@pletratech.com"
                  className="text-slate-900 hover:text-[#0284C7] dark:text-[#F4F6FB] dark:hover:text-[#2EC4FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] rounded"
                >
                  info@pletratech.com
                </a>
              </div>

              <div className="space-y-2.5">
                {CONTACT_OFFICES.map((office) => (
                  <div key={office.region} className="flex items-center gap-3 text-sm">
                    <Phone className="h-4 w-4 text-slate-400 dark:text-[#7E8AA3] shrink-0" aria-hidden="true" />
                    <span className="w-16 font-mono-tabular text-xs text-slate-500 dark:text-[#7E8AA3]">
                      {office.region}
                    </span>
                    <a
                      href={office.href}
                      className="font-mono-tabular text-slate-700 hover:text-slate-950 dark:text-[#A5B0C7] dark:hover:text-[#F4F6FB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] rounded"
                    >
                      {office.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Floating Form Card */}
          <div className="lg:col-span-7">
            <FloatingCard floatIndex={0} floatRange={4} tiltMax={1.5}>
              <div className="rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-white/15 dark:bg-[#05060A] dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)] p-6 sm:p-8">
                {status === 'success' ? (
                  <div className="space-y-5 py-6" role="status" aria-live="polite">
                    <div className="flex items-center gap-3 text-[#0284C7] dark:text-[#2EC4FF]">
                      <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F4F6FB]">
                        Discovery Request Confirmed
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A5B0C7]">
                      {serverMessage} Reference ID:{' '}
                      <span className="font-mono-tabular text-slate-900 dark:text-[#F4F6FB]">
                        {referenceId}
                      </span>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setValues({
                          name: '',
                          email: '',
                          phone: '',
                          lookingFor: 'Service',
                          requirement: '',
                        });
                      }}
                      className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-medium text-slate-900 hover:border-[#0284C7] dark:border-white/15 dark:text-[#F4F6FB] dark:hover:border-[#2EC4FF]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF]"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-slate-900 dark:text-[#F4F6FB]"
                        >
                          Name <span className="text-[#0284C7] dark:text-[#2EC4FF]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={values.name}
                          onChange={(e) => {
                            setValues({ ...values, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          placeholder="Alex Morgan"
                          className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284C7] dark:border-white/15 dark:bg-[#0B0E17] dark:text-[#F4F6FB] dark:placeholder:text-[#7E8AA3] dark:focus:border-[#2EC4FF] focus:outline-none focus:ring-1 focus:ring-[#2EC4FF]"
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-slate-900 dark:text-[#F4F6FB]"
                        >
                          Email <span className="text-[#0284C7] dark:text-[#2EC4FF]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={values.email}
                          onChange={(e) => {
                            setValues({ ...values, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          placeholder="alex@company.com"
                          className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284C7] dark:border-white/15 dark:bg-[#0B0E17] dark:text-[#F4F6FB] dark:placeholder:text-[#7E8AA3] dark:focus:border-[#2EC4FF] focus:outline-none focus:ring-1 focus:ring-[#2EC4FF]"
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-medium text-slate-900 dark:text-[#F4F6FB]"
                        >
                          Phone
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={values.phone}
                          onChange={(e) => {
                            setValues({ ...values, phone: e.target.value });
                            if (errors.phone) setErrors({ ...errors, phone: undefined });
                          }}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                          placeholder="+1 646-555-0199"
                          className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284C7] dark:border-white/15 dark:bg-[#0B0E17] dark:text-[#F4F6FB] dark:placeholder:text-[#7E8AA3] dark:focus:border-[#2EC4FF] focus:outline-none focus:ring-1 focus:ring-[#2EC4FF]"
                        />
                        {errors.phone && (
                          <p
                            id="contact-phone-error"
                            className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      <fieldset className="space-y-1.5">
                        <legend className="block text-xs font-medium text-slate-900 dark:text-[#F4F6FB]">
                          I&apos;m looking for
                        </legend>
                        <div className="grid grid-cols-3 gap-2 pt-0.5">
                          {(['Service', 'Job', 'Other'] as LookingForOption[]).map((opt) => {
                            const checked = values.lookingFor === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                role="radio"
                                aria-checked={checked}
                                onClick={() => {
                                  soundEngine.playClick();
                                  setValues({ ...values, lookingFor: opt });
                                }}
                                className={`min-h-[44px] rounded-lg border px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] ${
                                  checked
                                    ? 'border-[#0284C7] bg-sky-50 text-slate-950 dark:border-[#2EC4FF] dark:bg-[#2EC4FF]/15 dark:text-[#F4F6FB]'
                                    : 'border-slate-300 bg-slate-50 text-slate-600 hover:border-slate-400 dark:border-white/15 dark:bg-[#0B0E17] dark:text-[#A5B0C7] dark:hover:border-white/30'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-requirement"
                        className="block text-xs font-medium text-slate-900 dark:text-[#F4F6FB]"
                      >
                        Requirement <span className="text-[#0284C7] dark:text-[#2EC4FF]">*</span>
                      </label>
                      <textarea
                        id="contact-requirement"
                        name="requirement"
                        rows={4}
                        required
                        value={values.requirement}
                        onChange={(e) => {
                          setValues({ ...values, requirement: e.target.value });
                          if (errors.requirement) setErrors({ ...errors, requirement: undefined });
                        }}
                        aria-invalid={Boolean(errors.requirement)}
                        aria-describedby={errors.requirement ? 'contact-req-error' : undefined}
                        placeholder="Tell us about your Salesforce clouds, CPQ or Agentforce goals, or target launch window."
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284C7] dark:border-white/15 dark:bg-[#0B0E17] dark:text-[#F4F6FB] dark:placeholder:text-[#7E8AA3] dark:focus:border-[#2EC4FF] focus:outline-none focus:ring-1 focus:ring-[#2EC4FF]"
                      />
                      {errors.requirement && (
                        <p
                          id="contact-req-error"
                          className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.requirement}</span>
                        </p>
                      )}
                    </div>

                    {status === 'error' && serverMessage && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-lg border border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-200 p-3.5 text-xs"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500 dark:text-rose-400" aria-hidden="true" />
                        <span>{serverMessage}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <p className="text-xs text-slate-500 dark:text-[#7E8AA3]">
                        Typical response time: under 1 business day.
                      </p>
                      <MagneticButton type="submit" variant="primary" disabled={status === 'submitting'}>
                        {status === 'submitting' ? 'Sending Request...' : 'Schedule Discovery Call'}
                      </MagneticButton>
                    </div>
                  </form>
                )}
              </div>
            </FloatingCard>
          </div>
        </div>
      </div>
    </section>
  );
}
