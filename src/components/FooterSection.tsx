import { useState } from 'react';
import { X } from 'lucide-react';
import { CONTACT_OFFICES, SERVICES, SOCIAL_LINKS } from '../data/pletratechData';
import { useRouter } from '../hooks/useRouter';
import { soundEngine } from '../utils/soundEngine';

export function FooterSection() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const { navigate } = useRouter();

  return (
    <>
      <footer className="border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#05060A] py-14 sm:py-16 transition-colors duration-300">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand & Summary */}
            <div className="md:col-span-4 space-y-4">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  soundEngine.playClick();
                  navigate('/');
                }}
                aria-label="PletraTech home"
                className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] rounded"
              >
                {!logoError ? (
                  <img
                    src="/assets/aistudio/image_d4763711.png"
                    alt="PletraTech"
                    loading="lazy"
                    onError={() => setLogoError(true)}
                    className="h-11 w-auto object-contain"
                  />
                ) : (
                  <span className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-[#F4F6FB]">
                    PletraTech
                  </span>
                )}
              </a>
              <p className="max-w-xs text-sm leading-relaxed text-slate-600 dark:text-[#A5B0C7]">
                Certified Salesforce implementation partner delivering Revenue Cloud CPQ, Agentforce AI, Data 360, and managed services since 2018.
              </p>
              <p className="font-mono-tabular text-xs text-slate-500 dark:text-[#7E8AA3]">
                USA · Belgium · India
              </p>
            </div>

            {/* Company & Explore */}
            <div className="md:col-span-2 space-y-3">
              <h2 className="text-xs font-semibold tracking-wide text-slate-900 dark:text-[#F4F6FB]">
                Company
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-[#A5B0C7]">
                <li>
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      soundEngine.playClick();
                      navigate('/');
                    }}
                    className="hover:text-[#0284C7] dark:hover:text-[#2EC4FF] transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/about-us"
                    onClick={(e) => {
                      e.preventDefault();
                      soundEngine.playClick();
                      navigate('/about-us');
                    }}
                    className="hover:text-[#0284C7] dark:hover:text-[#2EC4FF] transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/careers-pletra-technologies"
                    onClick={(e) => {
                      e.preventDefault();
                      soundEngine.playClick();
                      navigate('/careers-pletra-technologies');
                    }}
                    className="hover:text-[#0284C7] dark:hover:text-[#2EC4FF] transition-colors"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="/contact-us"
                    onClick={(e) => {
                      e.preventDefault();
                      soundEngine.playClick();
                      navigate('/contact-us');
                    }}
                    className="hover:text-[#0284C7] dark:hover:text-[#2EC4FF] transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="/#case-studies"
                    onClick={(e) => {
                      e.preventDefault();
                      soundEngine.playClick();
                      navigate('/', '#case-studies');
                    }}
                    className="hover:text-[#0284C7] dark:hover:text-[#2EC4FF] transition-colors"
                  >
                    Case Studies
                  </a>
                </li>
                <li>
                  <a
                    href="/#faq"
                    onClick={(e) => {
                      e.preventDefault();
                      soundEngine.playClick();
                      navigate('/', '#faq');
                    }}
                    className="hover:text-[#0284C7] dark:hover:text-[#2EC4FF] transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div className="md:col-span-3 space-y-3">
              <h2 className="text-xs font-semibold tracking-wide text-slate-900 dark:text-[#F4F6FB]">
                Salesforce Practices
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-[#A5B0C7]">
                {SERVICES.map((svc) => (
                  <li key={svc.id}>
                    <a
                      href="/#services"
                      onClick={(e) => {
                        e.preventDefault();
                        soundEngine.playClick();
                        navigate('/', '#services');
                      }}
                      className="hover:text-[#0284C7] dark:hover:text-[#2EC4FF] transition-colors"
                    >
                      {svc.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="md:col-span-3 space-y-4">
              <h2 className="text-xs font-semibold tracking-wide text-slate-900 dark:text-[#F4F6FB]">
                Global Offices
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-[#A5B0C7]">
                <li>
                  <a
                    href="mailto:info@pletratech.com"
                    className="text-[#0284C7] dark:text-[#2EC4FF] font-medium hover:underline"
                  >
                    info@pletratech.com
                  </a>
                </li>
                {CONTACT_OFFICES.map((office) => (
                  <li key={office.region} className="space-y-0.5">
                    <div className="font-mono-tabular text-xs">
                      <span className="font-semibold text-slate-700 dark:text-[#CBD5E1]">
                        {office.region} ({office.city}):{' '}
                      </span>
                      <a
                        href={office.href}
                        className="hover:text-[#0284C7] dark:hover:text-[#2EC4FF] transition-colors"
                      >
                        {office.phone}
                      </a>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <h3 className="text-xs font-semibold tracking-wide text-slate-900 dark:text-[#F4F6FB] mb-2">
                  Social
                </h3>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-600 dark:text-[#A5B0C7]">
                  {SOCIAL_LINKS.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#0284C7] dark:hover:text-[#2EC4FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] rounded"
                    >
                      {s.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-200 dark:border-white/10 pt-8 text-xs text-slate-500 dark:text-[#7E8AA3] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Pletratech. All rights reserved.</p>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="w-fit text-left hover:text-slate-950 dark:hover:text-[#F4F6FB] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] rounded"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </footer>

      {/* Accessible Privacy Policy Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 dark:bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white dark:border-white/15 dark:bg-[#0B0E17] p-6 sm:p-8 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2
                id="privacy-modal-title"
                className="font-display text-xl font-bold text-slate-900 dark:text-[#F4F6FB]"
              >
                Privacy Policy Summary
              </h2>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy policy"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-950 dark:border-white/10 dark:text-[#A5B0C7] dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A5B0C7]">
              PletraTech collects contact details submitted via the discovery call and career forms strictly to respond to consulting, implementation, or career inquiries. We do not sell or broker client information to third parties.
            </p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A5B0C7]">
              For data access, deletion, or GDPR inquiries in the EU/Belgium, US, or India, write to{' '}
              <a href="mailto:info@pletratech.com" className="text-[#0284C7] dark:text-[#2EC4FF] hover:underline">
                info@pletratech.com
              </a>
              .
            </p>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="rounded-lg bg-[#0284C7] px-4 py-2 text-xs font-semibold text-white dark:bg-[#2EC4FF] dark:text-[#05060A]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
