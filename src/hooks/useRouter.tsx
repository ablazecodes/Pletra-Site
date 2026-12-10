import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

export type AppRoute =
  | '/'
  | '/about-us'
  | '/careers-pletra-technologies'
  | '/contact-us';

function normalizePath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/about-us') return '/about-us';
  if (clean === '/careers-pletra-technologies') return '/careers-pletra-technologies';
  if (clean === '/contact-us') return '/contact-us';
  return '/';
}

interface RouterContextValue {
  route: AppRoute;
  navigate: (to: AppRoute, hash?: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  route: '/',
  navigate: () => {},
});

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizePath(window.location.pathname);
  });

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: AppRoute, hash?: string) => {
    const targetUrl = hash ? `${to}${hash.startsWith('#') ? hash : `#${hash}`}` : to;
    if (window.location.pathname !== to || hash) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(to);

    if (hash) {
      const cleanId = hash.replace(/^#/, '');
      window.setTimeout(() => {
        const el = document.getElementById(cleanId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return <RouterContext.Provider value={{ route, navigate }}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterContextValue {
  return useContext(RouterContext);
}
