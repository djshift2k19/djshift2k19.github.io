import { useEffect, useRef, useState } from 'react';
import { rotating } from '../data/wall';
import { isSet, site } from '../data/site';
import { Arrow, Placeholder, prefersReducedMotion, useJhbTime } from './ui';

const NAME = site.firstName.toUpperCase();

// The portrait is bundled at build time if src/assets/me.(jpg|jpeg|png|webp) exists; otherwise a monogram stands in.
const photo = Object.values(
  import.meta.glob<string>('../assets/me.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }),
)[0];

/** A taped-on photo print, tilted, that straightens on hover. */
function Portrait() {
  return (
    <figure className="portrait">
      <span className="tape" aria-hidden="true" />
      <div className="portrait-frame">
        {photo ? (
          <img src={photo} alt={`Portrait of ${site.firstName} ${site.surname}`} width={800} height={1000} decoding="async" fetchPriority="high" />
        ) : (
          <div className="monogram" role="img" aria-label={`${site.firstName} ${site.surname} monogram`}>
            <span>S</span>
            <span>M</span>
          </div>
        )}
      </div>
      <figcaption>
        <span>{site.firstName}</span>
        <span>JHB · 2026</span>
      </figcaption>
    </figure>
  );
}

/** Giant name whose letters widen and thicken towards the pointer. */
function KineticName() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !matchMedia('(pointer: fine)').matches) return;
    const letters = Array.from(el.querySelectorAll<HTMLSpanElement>('.kl'));
    let raf = 0;
    let px = -1;

    const paint = () => {
      raf = 0;
      for (const l of letters) {
        if (px < 0) {
          l.style.removeProperty('--w');
          l.style.removeProperty('--g');
          continue;
        }
        const r = l.getBoundingClientRect();
        const d = Math.abs(px - (r.left + r.width / 2)) / window.innerWidth; // 0..1
        const k = Math.max(0, 1 - d * 3.2); // influence falls off over ~30% of the screen
        l.style.setProperty('--w', String(78 + k * 47)); // width axis 78..125
        l.style.setProperty('--g', String(560 + k * 340)); // weight 560..900
      }
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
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

  return (
    <h1 className="kinetic" ref={ref} aria-label={isSet(site.surname) ? `${site.firstName} ${site.surname}` : site.firstName}>
      {NAME.split('').map((ch, i) => (
        <span key={i} className="kl" style={{ ['--i' as string]: i }} aria-hidden="true">
          {ch}
        </span>
      ))}
    </h1>
  );
}

/** "I build ___" with a word that rolls through what I make. */
function Rotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % rotating.length), 2200);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="rotator">
      <span className="sr-only">I build Apex, Lightning Web Components, Flows, React apps, Postgres policies and integrations.</span>
      <span className="rot-lead" aria-hidden="true">I build</span>{' '}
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
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-meta">
        <p className="hm-item">
          <span className="live" aria-hidden="true" /> Available for developer roles
        </p>
        <p className="hm-item hm-center">
          {site.firstName} <Placeholder value={site.surname}>{(v) => v}</Placeholder> — {site.role}
        </p>
        <p className="hm-item hm-right">
          Johannesburg <span className="clock">{time} SAST</span>
        </p>
      </div>

      <div className="hero-mid">
        <p className="note note-a" aria-hidden="true">
          fig. 01 — the developer
        </p>
        <KineticName />
        <Portrait />
        <p className="note note-b" aria-hidden="true">
          ↳ intern 2024 → intermediate 2026
        </p>
      </div>

      <div className="hero-foot">
        <p className="hero-statement">
          Salesforce developer who also ships <span className="hl">full‑stack</span> React&nbsp;+&nbsp;Postgres products.
        </p>
        <div className="hero-side">
          <Rotator />
          <div className="hero-ctas">
            <a className="btn btn-ink" href="#/work" data-cursor="Open">
              See the work <Arrow dir="e" />
            </a>
            <a className="btn btn-line" href="#/contact">
              Contact
            </a>
          </div>
        </div>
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
