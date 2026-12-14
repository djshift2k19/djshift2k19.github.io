import { useEffect, useRef, useState } from 'react';
import { site } from '../data/site';
import { rotating } from '../data/wall';
import { cv, photo, photoSmall } from './assets';
import { Arrow, prefersReducedMotion, useJhbTime } from './ui';

type Pt = [number, number];

/** A closed polygon with rounded corners: each corner is cut back by `t` of its edges and curved through the vertex. */
function roundedPolygon(pts: Pt[], t: number) {
  const lerp = (a: Pt, b: Pt, k: number): Pt => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const f = (p: Pt) => `${+p[0].toFixed(4)} ${+p[1].toFixed(4)}`;
  let d = '';
  pts.forEach((v, i) => {
    const prev = pts[(i + pts.length - 1) % pts.length];
    const next = pts[(i + 1) % pts.length];
    const a = lerp(v, prev, t);
    const b = lerp(v, next, t);
    d += `${i === 0 ? 'M' : 'L'}${f(a)} Q${f(v)} ${f(b)} `;
  });
  return d + 'Z';
}

// Pointy-top hexagon in a 100 x 115.47 box (a regular hexagon's proportions).
// Starts at the bottom-right corner so the outline's dash gaps can sit mid-way up both vertical sides.
const HEX_OUTER: Pt[] = [
  [98, 85.8],
  [50, 113.5],
  [2, 85.8],
  [2, 29.7],
  [50, 2],
  [98, 29.7],
];
// The same shape in 0–1 units, for clipping the photo.
const HEX_CLIP: Pt[] = [
  [0.5, 0],
  [1, 0.25],
  [1, 0.75],
  [0.5, 1],
  [0, 0.75],
  [0, 0.25],
];
const OUTER_D = roundedPolygon(HEX_OUTER, 0.13);
const CLIP_D = roundedPolygon(HEX_CLIP, 0.11);

/**
 * The portrait in a hexagon, with an open hexagon outline around it (gaps on both sides),
 * a caption, and a certification seal whose lettering turns slowly.
 */
export function Portrait() {
  return (
    <figure className="plate">
      <div className="hex">
        <svg className="hex-line" viewBox="0 0 100 115.47" aria-hidden="true">
          <defs>
            <clipPath id="hex-clip" clipPathUnits="objectBoundingBox">
              <path d={CLIP_D} />
            </clipPath>
          </defs>
          <path d={OUTER_D} pathLength={100} />
        </svg>
        <div className="hex-img">
          {photo ? (
            <img
              src={photo}
              {...(photoSmall ? { srcSet: `${photoSmall} 480w, ${photo} 880w`, sizes: '(max-width: 760px) min(52vw, 15rem), 23vw' } : {})}
              alt={`Portrait of ${site.firstName} ${site.surname}`}
              width={880}
              height={1320}
              decoding="async"
              fetchPriority="high"
            />
          ) : (
            <div className="monogram" role="img" aria-label={`${site.firstName} ${site.surname} monogram`}>
              <span>S</span>
              <span>M</span>
            </div>
          )}
        </div>
        <Seal />
      </div>
      <figcaption>
        <span>Fig. 01</span>
        <span>
          {site.firstName} {site.surname}, Johannesburg
        </span>
      </figcaption>
    </figure>
  );
}

/** A round seal: "6×" in the middle, "Salesforce certified" set on a circle around it. */
function Seal() {
  return (
    <span className="seal" role="img" aria-label="Six times Salesforce certified">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path id="seal-path" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0" />
        </defs>
        <text>
          <textPath href="#seal-path" textLength="280">
            SALESFORCE CERTIFIED · SIX TIMES ·
          </textPath>
        </text>
      </svg>
      <b aria-hidden="true">6×</b>
    </span>
  );
}

/** Full name, set large. Letters widen and thicken towards the pointer on desktop. */
function KineticName() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !matchMedia('(pointer: fine)').matches) return;
    const letters = Array.from(el.querySelectorAll<HTMLSpanElement>('.kl'));
    let raf = 0;
    let px = -1;
    let py = -1;
    const paint = () => {
      raf = 0;
      for (const l of letters) {
        if (px < 0) {
          l.style.removeProperty('--w');
          l.style.removeProperty('--g');
          continue;
        }
        const r = l.getBoundingClientRect();
        const dx = (px - (r.left + r.width / 2)) / window.innerWidth;
        const dy = (py - (r.top + r.height / 2)) / window.innerHeight;
        const k = Math.max(0, 1 - Math.hypot(dx, dy * 0.6) * 3.4);
        l.style.setProperty('--w', String(82 + k * 43));
        l.style.setProperty('--g', String(600 + k * 300));
      }
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      px = -1;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const hero = el.closest('.hero') as HTMLElement;
    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  const line = (word: string, cls: string, offset: number) => (
    <span className={`kn-line ${cls}`} aria-hidden="true">
      {word.split('').map((ch, i) => (
        <span key={i} className="kl" style={{ ['--i' as string]: i + offset }}>
          {ch}
        </span>
      ))}
    </span>
  );

  return (
    <h1 className="kinetic" ref={ref} aria-label={`${site.firstName} ${site.surname}`}>
      {line(site.firstName.toUpperCase(), 'kn-first', 0)}
      {line(site.surname.toUpperCase(), 'kn-last outline', site.firstName.length)}
    </h1>
  );
}

/** "I build ___" with a word that rolls through what I make. */
function Rotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = setInterval(() => setI((n) => (n + 1) % rotating.length), 2200);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="rotator">
      <span className="sr-only">I build Apex, Lightning Web Components, Flows, React 19 apps, Postgres policies and integrations.</span>
      <span className="rot-lead" aria-hidden="true">
        I build
      </span>{' '}
      <span className="rot-window" aria-hidden="true">
        <span key={i} className="rot-word">
          {rotating[i]}
        </span>
      </span>
    </p>
  );
}

export function Hero() {
  const time = useJhbTime();
  const ref = useRef<HTMLElement>(null);

  // the column grid lights up around the pointer
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !matchMedia('(pointer: fine)').matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
        el.classList.add('lit');
      });
    };
    const onLeave = () => el.classList.remove('lit');
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero" aria-label="Introduction" ref={ref}>
      <div className="hero-meta">
        <p className="hm-item">
          <span className="live" aria-hidden="true" /> {site.availability}
        </p>
        <p className="hm-item hm-center">
          {site.title} · {site.employer}
        </p>
        <p className="hm-item hm-right">
          Johannesburg <span className="clock">{time} SAST</span>
        </p>
      </div>

      <div className="cover">
        <div className="hero-copy">
          <p className="hello">
            <span className="hello-dash" aria-hidden="true" />
            Hi, I’m
          </p>
          <KineticName />
          <p className="hero-statement">
            Salesforce developer who also ships <em className="ital">full‑stack</em> React&nbsp;+&nbsp;Postgres products.
          </p>
          <Rotator />
          <div className="hero-ctas">
            <a className="btn btn-ink" href="#/work" data-cursor="Open">
              See the work <Arrow dir="e" />
            </a>
            <a className="btn btn-line" href="#/contact">
              Contact
            </a>
            {cv && (
              <a className="btn btn-line" href={cv} download={`${site.firstName}-${site.surname}-CV.pdf`}>
                Download CV <Arrow dir="down" />
              </a>
            )}
          </div>
          <ul className="hero-figs" aria-label="At a glance">
            <li>
              <b>3</b> years on Salesforce
            </li>
            <li>
              <b>15+</b> industries
            </li>
            <li>
              <b>9</b> products shipped
            </li>
          </ul>
        </div>
        <Portrait />
      </div>

      <button
        type="button"
        className="scroll-cue"
        aria-label="Scroll to content"
        onClick={() => document.getElementById('marquee')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })}
      >
        <span>Scroll</span>
        <span className="scroll-line" aria-hidden="true" />
      </button>
    </section>
  );
}
