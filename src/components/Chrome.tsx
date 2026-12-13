import { useEffect, useRef } from 'react';
import { prefersReducedMotion, ThemeToggle, type Route } from './ui';

export const TABS: { route: Route; label: string; short: string; icon: string }[] = [
  { route: 'home', label: 'Home', short: 'Home', icon: 'M3 9.5 10 4l7 5.5V16a1 1 0 0 1-1 1h-4v-4.5H8V17H4a1 1 0 0 1-1-1z' },
  { route: 'about', label: 'About', short: 'About', icon: 'M10 10a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM3.5 17c.6-3.2 3.3-5 6.5-5s5.9 1.8 6.5 5' },
  { route: 'work', label: 'Work', short: 'Work', icon: 'M3 7h14v9H3zM7.5 7V4.5h5V7M3 11h14' },
  { route: 'components', label: 'Components', short: 'LWCs', icon: 'M3.5 3.5h5v5h-5zM11.5 3.5h5v5h-5zM3.5 11.5h5v5h-5zM11.5 11.5h5v5h-5z' },
  { route: 'clients', label: 'Clients', short: 'Clients', icon: 'M3 17V7l5-3v13M8 17V9h9v8M11 12h3M11 14.5h3M2 17h16' },
  { route: 'contact', label: 'Contact', short: 'Contact', icon: 'M3 5h14v10H3zM3.5 5.5 10 11l6.5-5.5' },
];

export function Nav({ route }: { route: Route }) {
  const bar = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    let raf = 0;
    let lastY = window.scrollY;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.current?.style.setProperty('--p', String(max > 0 ? y / max : 0));
        // hide when scrolling down a long page, show when scrolling up
        nav.current?.classList.toggle('tucked', y > window.innerHeight * 0.6 && y > lastY);
        nav.current?.classList.toggle('solid', y > 40);
        lastY = y;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [route]);

  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <header className="nav" ref={nav}>
        <a href="#/home" className="nav-logo" aria-label="S. Home">
          S<span>.</span>
        </a>
        <nav aria-label="Main">
          <ul className="tabs">
            {TABS.map((t) => (
              <li key={t.route}>
                <a href={`#/${t.route}`} aria-current={route === t.route ? 'page' : undefined}>
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </header>
      <nav className="tabbar" aria-label="Main, mobile">
        <ul>
          {TABS.map((t) => (
            <li key={t.route}>
              <a href={`#/${t.route}`} aria-current={route === t.route ? 'page' : undefined}>
                <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
                  <path d={t.icon} />
                </svg>
                <span>{t.short}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

/** A soft ring that trails the pointer and shows a label over [data-cursor] elements. Desktop only. */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ring.current;
    if (!el || prefersReducedMotion() || !matchMedia('(pointer: fine)').matches) return;
    document.documentElement.classList.add('has-cursor');
    let x = -100,
      y = -100,
      cx = x,
      cy = y,
      raf = 0;
    const tick = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (el.classList.contains('is-gone') && x < -50) {
        cx = e.clientX;
        cy = e.clientY;
        el.classList.remove('is-gone');
      }
      x = e.clientX;
      y = e.clientY;
      const target = (e.target as Element).closest?.('[data-cursor], a, button');
      const label = target?.getAttribute('data-cursor') ?? '';
      el.dataset.label = label;
      el.classList.toggle('is-label', !!label);
      el.classList.toggle('is-hover', !!target && !label);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => el.classList.add('is-gone');
    const onEnter = () => el.classList.remove('is-gone');
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('pointerenter', onEnter);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('pointerenter', onEnter);
      document.documentElement.classList.remove('has-cursor');
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div className="cursor is-gone" ref={ring} aria-hidden="true" />;
}

/** Floating back-to-top button, shown once the page has scrolled. */
export function BackToTop() {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const on = () => ref.current?.classList.toggle('show', window.scrollY > 700);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <button
      ref={ref}
      type="button"
      className="to-top-fab"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })}
    >
      <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
      </svg>
    </button>
  );
}
