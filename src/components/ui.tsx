import { useEffect, useRef, useState, type ReactNode } from 'react';
import { isSet } from '../data/site';

/** Renders children with a real value; hides unset placeholders in production, flags them in dev. */
export function Placeholder({ value, children }: { value: string; children: (v: string) => ReactNode }) {
  if (isSet(value)) return <>{children(value)}</>;
  if (import.meta.env.DEV) return <mark className="todo" title="Placeholder: fill in src/data">{value}</mark>;
  return null;
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True once the element has scrolled into view (stays true). */
export function useInView<T extends Element>(rootMargin = '0px 0px -12% 0px') {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return [ref, inView] as const;
}

export const ROUTES = ['home', 'about', 'work', 'components', 'clients', 'contact'] as const;
export type Route = (typeof ROUTES)[number];
export type RouteState = { route: Route; sub: string };

const parseHash = (): RouteState | null => {
  const h = window.location.hash;
  if (!h.startsWith('#/')) return null; // plain anchors like #main are not routes
  const [r = '', sub = ''] = h.slice(2).split('/');
  return { route: (ROUTES as readonly string[]).includes(r) ? (r as Route) : 'home', sub: decodeURIComponent(sub) };
};

/** Tiny hash router: #/work/offramp → { route: 'work', sub: 'offramp' }. */
export function useRoute(): RouteState {
  const [state, setState] = useState<RouteState>(() => parseHash() ?? { route: 'home', sub: '' });
  useEffect(() => {
    const on = () => {
      const p = parseHash();
      if (p) setState(p);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return state;
}

/** Adds `.in` to every [data-reveal] element once it scrolls into view. Re-runs when `key` changes. */
export function useReveal(key?: string) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}

/** Johannesburg wall-clock time, updated every 15 s. */
export function useJhbTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-ZA', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Africa/Johannesburg' }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return t;
}

type Theme = 'dark' | 'light';

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme as Theme) || 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#121211' : '#efe9dd');
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
  }, [theme]);
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button type="button" className="theme-btn" onClick={() => setTheme(next)} aria-label={`Switch to ${next} theme`}>
      <span className="theme-knob" aria-hidden="true" />
    </button>
  );
}

export const Arrow = ({ dir = 'ne' }: { dir?: 'ne' | 'e' | 'w' | 'up' | 'down' }) => (
  <svg viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="arrow">
    {dir === 'ne' && <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />}
    {dir === 'e' && <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />}
    {dir === 'w' && <path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5" />}
    {dir === 'down' && <path d="M8 2.5v11M3.5 9 8 13.5 12.5 9" />}
    {dir === 'up' && <path d="M8 13.5v-11M3.5 7 8 2.5 12.5 7" />}
  </svg>
);
