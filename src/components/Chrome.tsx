import { useEffect, useRef } from 'react';
import { prefersReducedMotion, ThemeToggle } from './ui';

const LINKS = [
  ['#work', 'Work'],
  ['#components', 'Components'],
  ['#clients', 'Clients'],
  ['#climb', 'Journey'],
  ['#contact', 'Contact'],
];

export function Nav() {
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
        // hide when scrolling down past the hero, show when scrolling up
        nav.current?.classList.toggle('tucked', y > window.innerHeight * 0.6 && y > lastY);
        nav.current?.classList.toggle('solid', y > 40);
        lastY = y;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <header className="nav" ref={nav}>
        <a href="#top" className="nav-logo" aria-label="S. Back to top">
          S<span>.</span>
        </a>
        <nav aria-label="Sections">
          <ul>
            {LINKS.map(([href, label]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </header>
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
