import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AboutUsPage } from './components/AboutUsPage';
import { AgentforceSpotlight } from './components/AgentforceSpotlight';
import { ApproachAndServices } from './components/ApproachAndServices';
import { CareersPage } from './components/CareersPage';
import { ContactUsPage } from './components/ContactUsPage';
import { CursorGlow } from './components/CursorGlow';
import { DiscoveryCallSection } from './components/DiscoveryCallSection';
import { FaqSection } from './components/FaqSection';
import { FooterSection } from './components/FooterSection';
import { HeroLatticeCanvas } from './components/HeroLatticeCanvas';
import { HeroSection } from './components/HeroSection';
import { IndustriesSection } from './components/IndustriesSection';
import { Navbar } from './components/Navbar';
import { ProductsSection } from './components/ProductsSection';
import { ProofBar } from './components/ProofBar';
import { StageHud } from './components/StageHud';
import { WhyAndCaseStudies } from './components/WhyAndCaseStudies';
import { useReducedMotion } from './hooks/useReducedMotion';
import { RouterProvider, useRouter } from './hooks/useRouter';
import { ThemeProvider } from './hooks/useTheme';

function AppShell() {
  const [prefillRequirement, setPrefillRequirement] = useState('');
  const { route, navigate } = useRouter();
  const reducedMotion = useReducedMotion();

  const jumpToContactWithTopic = (topic: string) => {
    setPrefillRequirement(`Interested in scoping ${topic} with PletraTech's Salesforce team.`);
    if (route === '/') {
      const el = document.getElementById('contact');
      el?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/contact-us');
    }
  };

  return (
    <div className="relative min-h-screen bg-white text-[#050914] dark:bg-[#05060A] dark:text-[#F4F6FB] transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#2EC4FF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#05060A]"
      >
        Skip to main content
      </a>

      <CursorGlow />
      <Navbar />
      {route === '/' && <StageHud />}

      <main id="main-content" className="relative z-20">
        <AnimatePresence mode="wait">
          {route === '/' && (
            <motion.div
              key="home"
              initial={reducedMotion ? false : { opacity: 0.92, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0.92, y: -6 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Shared atmospheric band so the 3D Customer 360 Cube Matrix spans Section 1 & Section 2 */}
              <div className="relative overflow-hidden bg-white dark:bg-[#05060A] transition-colors duration-300">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(14,165,233,0.16),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(245,158,11,0.12),_transparent_50%)] dark:bg-none"
                />
                <HeroLatticeCanvas />
                <HeroSection />
                <ProofBar />
              </div>

              <ApproachAndServices
                onSelectServiceForContact={(title) => jumpToContactWithTopic(title)}
              />
              <AgentforceSpotlight />
              <IndustriesSection
                onSelectIndustryForContact={(industry) =>
                  jumpToContactWithTopic(`${industry} Salesforce Architecture`)
                }
              />
              <ProductsSection />
              <WhyAndCaseStudies />
              <FaqSection />
              <DiscoveryCallSection prefillRequirement={prefillRequirement} />
            </motion.div>
          )}

          {route === '/about-us' && (
            <motion.div
              key="about-us"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <AboutUsPage />
            </motion.div>
          )}

          {route === '/careers-pletra-technologies' && (
            <motion.div
              key="careers"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <CareersPage />
            </motion.div>
          )}

          {route === '/contact-us' && (
            <motion.div
              key="contact-us"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <ContactUsPage prefillRequirement={prefillRequirement} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <FooterSection />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </ThemeProvider>
  );
}
