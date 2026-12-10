import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useRouter, type AppRoute } from '../hooks/useRouter';
import { useTheme } from '../hooks/useTheme';
import { MagneticButton } from './MagneticButton';

interface NavLinkItem {
  label: string;
  to: AppRoute;
  hash?: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/', hash: '#services' },
  { label: 'Industries', to: '/', hash: '#industries' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Careers', to: '/careers-pletra-technologies' },
  { label: 'Contact Us', to: '/contact-us' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { route, navigate } = useRouter();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavLinkItem
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    navigate(item.to, item.hash);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#05060A]/88 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Mark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            navigate('/');
          }}
          aria-label="PletraTech home"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] rounded"
        >
          {!logoError ? (
            <img
              src="/assets/aistudio/image_d4763711.png"
              alt="PletraTech"
              onError={() => setLogoError(true)}
              className="h-9 sm:h-10 w-auto object-contain drop-shadow-[0_0_12px_rgba(46,196,255,0.18)]"
            />
          ) : (
            <span className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-[#F4F6FB]">
              PletraTech
            </span>
          )}
        </a>

        {/* Zone 2: Clean single-line navigation links including Home */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5 lg:gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = !link.hash && route === link.to;
            const href = link.hash ? `${link.to}${link.hash}` : link.to;
            return (
              <a
                key={link.label}
                href={href}
                onClick={(e) => handleNavClick(e, link)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF] rounded ${
                  isActive
                    ? 'text-[#0284C7] dark:text-[#2EC4FF] underline'
                    : 'text-[#0F172A] hover:text-[#0284C7] dark:text-[#CBD5E1] dark:hover:text-[#F4F6FB]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle & Primary CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-[#0284C7]/50 hover:text-slate-950 dark:border-white/10 dark:bg-[#0B0E17] dark:text-[#A5B0C7] dark:hover:border-[#2EC4FF]/40 dark:hover:text-[#F4F6FB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
            )}
          </button>

          <div className="hidden sm:block pl-1">
            <MagneticButton
              onClick={() => navigate('/contact-us')}
              variant="primary"
              className="px-4 py-2 text-xs"
            >
              Talk to an Expert
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-900 dark:border-white/10 dark:bg-[#0B0E17] dark:text-[#F4F6FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4FF]"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#05060A] px-4 py-4 space-y-2"
        >
          {NAV_LINKS.map((link) => {
            const isActive = !link.hash && route === link.to;
            const href = link.hash ? `${link.to}${link.hash}` : link.to;
            return (
              <a
                key={link.label}
                href={href}
                onClick={(e) => handleNavClick(e, link)}
                className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-sky-50 text-[#0284C7] font-semibold dark:bg-[#0B0E17] dark:text-[#2EC4FF]'
                    : 'text-slate-700 hover:bg-sky-50 hover:text-slate-950 dark:text-[#A5B0C7] dark:hover:bg-[#0B0E17] dark:hover:text-[#F4F6FB]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              navigate('/contact-us');
            }}
            className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#0284C7] text-white dark:bg-[#2EC4FF] dark:text-[#05060A] px-4 text-sm font-semibold"
          >
            Talk to an Expert
          </button>
        </nav>
      )}
    </header>
  );
}
