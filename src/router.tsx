import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { LEGACY_REDIRECTS } from './content/site.ts';

interface RouterContextType {
  pathname: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const RouterContext = createContext<RouterContextType>({
  pathname: '/',
  navigate: () => {},
});

export function normalizePathname(raw: string): string {
  const pathOnly = raw.split('#')[0].split('?')[0] || '/';
  if (pathOnly.length > 1 && pathOnly.endsWith('/')) {
    return pathOnly.slice(0, -1);
  }
  return pathOnly || '/';
}

export function RouterProvider({
  children,
  initialPath,
}: {
  children: React.ReactNode;
  initialPath?: string;
}) {
  const [pathname, setPathname] = useState<string>(() => {
    if (initialPath) return normalizePathname(initialPath);
    if (typeof window !== 'undefined') {
      return normalizePathname(window.location.pathname);
    }
    return '/';
  });

  // Handle legacy URL redirects client-side as a fallback to Apache 301 rules
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const normalized = normalizePathname(window.location.pathname);
    const redirectTarget = LEGACY_REDIRECTS[normalized];
    if (redirectTarget) {
      window.history.replaceState({}, '', redirectTarget);
      setPathname(redirectTarget);
    }
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    if (typeof window === 'undefined') return;
    const [rawPath, hash] = to.split('#');
    const targetPath = normalizePathname(rawPath || '/');
    const redirectTarget = LEGACY_REDIRECTS[targetPath] || targetPath;
    const finalUrl = hash ? `${redirectTarget}#${hash}` : redirectTarget;

    if (normalizePathname(window.location.pathname) === redirectTarget && !hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (options?.replace) {
      window.history.replaceState({}, '', finalUrl);
    } else {
      window.history.pushState({}, '', finalUrl);
    }

    setPathname(redirectTarget);

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const normalized = normalizePathname(window.location.pathname);
      setPathname(LEGACY_REDIRECTS[normalized] || normalized);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function Link({
  href,
  children,
  className = '',
  onClick,
  target,
  rel,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const { navigate, pathname } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      target === '_blank' ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('#')
    ) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  const targetPath = normalizePathname(href);
  const isActive = pathname === targetPath || (targetPath !== '/' && pathname.startsWith(targetPath + '/'));

  return (
    <a
      href={href}
      onClick={handleClick}
      className={className}
      data-active={isActive ? 'true' : undefined}
      target={target}
      rel={rel}
      {...props}
    >
      {children}
    </a>
  );
}
