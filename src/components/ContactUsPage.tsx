import { Building2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_OFFICES } from '../data/pletratechData';
import { DiscoveryCallSection } from './DiscoveryCallSection';
import { FloatingCard, MaskReveal } from './MotionPrimitives';
import { SectionNetworkCanvas } from './SectionNetworkCanvas';
import { SpotlightCard } from './SpotlightCard';

export function ContactUsPage({ prefillRequirement }: { prefillRequirement: string }) {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-[#05060A] transition-colors duration-300">
      {/* Animated Global Offices Hero */}
      <section className="relative overflow-hidden py-20 sm:py-24">
        <SectionNetworkCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-white/85 via-white/65 to-white/90 dark:from-[#05060A]/80 dark:via-[#05060A]/62 dark:to-[#05060A]/90"
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-5">
            <MaskReveal immediate>
              <p className="font-mono-tabular text-sm font-semibold tracking-wide text-[#0369A1] dark:text-[#38BDF8]">
                Contact PletraTech · Direct Regional Hubs
              </p>
            </MaskReveal>
            <MaskReveal immediate delay={0.08}>
              <h1 className="font-display text-balance text-4xl font-bold tracking-tight text-[#050914] dark:text-[#F4F6FB] sm:text-5xl">
                Connect directly with our architects in the USA, Belgium, or India
              </h1>
            </MaskReveal>
            <MaskReveal immediate delay={0.16}>
              <p className="text-base leading-relaxed text-[#1E293B] dark:text-[#CBD5E1] sm:text-lg">
                Reach out for Salesforce implementation scoping, managed services, partnership inquiries, or career opportunities at{' '}
                <a
                  href="mailto:info@pletratech.com"
                  className="font-semibold text-[#0284C7] dark:text-[#2EC4FF] hover:underline"
                >
                  info@pletratech.com
                </a>
                .
              </p>
            </MaskReveal>
          </div>

          {/* 3 Floating Global Office Cards */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CONTACT_OFFICES.map((office, idx) => (
              <FloatingCard key={office.region} floatIndex={idx} floatRange={5} tiltMax={3}>
                <SpotlightCard className="h-full p-6 sm:p-7 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular text-xs font-semibold text-[#B45309] dark:text-[#F59E0B]">
                      {office.region} Hub
                    </span>
                    <Building2 className="h-4 w-4 text-[#0284C7] dark:text-[#2EC4FF]" aria-hidden="true" />
                  </div>

                  <h2 className="font-display text-2xl font-bold text-[#050914] dark:text-[#F4F6FB]">
                    {office.city}
                  </h2>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A5B0C7]">
                    {office.focus}
                  </p>

                  <div className="space-y-2.5 border-t border-slate-200 dark:border-white/10 pt-4 text-xs text-slate-700 dark:text-[#CBD5E1]">
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0284C7] dark:text-[#2EC4FF]" aria-hidden="true" />
                      <span>{office.address}</span>
                    </p>
                    <p className="flex items-center gap-2 font-mono-tabular">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#B45309] dark:text-[#F59E0B]" aria-hidden="true" />
                      <a href={office.href} className="hover:text-[#0284C7] dark:hover:text-[#2EC4FF] transition-colors">
                        {office.phone}
                      </a>
                    </p>
                    <p className="flex items-center gap-2 font-mono-tabular text-slate-500 dark:text-[#7E8AA3]">
                      <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{office.timezone}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#0284C7] dark:text-[#2EC4FF]" aria-hidden="true" />
                      <a href="mailto:info@pletratech.com" className="hover:underline">
                        info@pletratech.com
                      </a>
                    </p>
                  </div>
                </SpotlightCard>
              </FloatingCard>
            ))}
          </div>
        </div>
      </section>

      {/* Re-use Animated Discovery Form Section with Orbital Field Backdrop */}
      <DiscoveryCallSection prefillRequirement={prefillRequirement} />
    </div>
  );
}
