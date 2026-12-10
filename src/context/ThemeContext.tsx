import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeMode = 'dark' | 'light';

interface ExperienceContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  motionOverrideReduced: boolean;
  toggleMotionOverride: () => void;
}

const ExperienceContext = createContext<ExperienceContextValue>({
  theme: 'dark',
  toggleTheme: () => {},
  setTheme: () => {},
  motionOverrideReduced: false,
  toggleMotionOverride: () => {},
});

export function ExperienceProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('pletratech-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const [motionOverrideReduced, setMotionOverrideReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('pletratech-reduce-motion') === 'true';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('pletratech-theme', theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem('pletratech-reduce-motion', String(motionOverrideReduced));
  }, [motionOverrideReduced]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleMotionOverride = () => {
    setMotionOverrideReduced((prev) => !prev);
  };

  return (
    <ExperienceContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme: setThemeState,
        motionOverrideReduced,
        toggleMotionOverride,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience() {
  return useContext(ExperienceContext);
}
