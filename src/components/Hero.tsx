import { useEffect, useRef, useState } from 'react';
import { site } from '../data/site';
import { rotating } from '../data/wall';
import { cv, photo, photoSmall } from './assets';
import { Arrow, prefersReducedMotion, useJhbTime } from './ui';

/** A rounded portrait, tilted, with an offset outline frame and a certification sticker. */
export function Portrait({ variant = 'hero' }: { variant?: 'hero' | 'about' }) {
  return (
    <figure className={`portrait portrait-${variant}`}>
      <span className="portrait-outline" aria-hidden="true" />
      <div className="portrait-frame">
        {photo ? (
          <img
            src={photo}
            {...(photoSmall
              ? {
                  srcSet: `${photoSmall} 480w, ${photo} 880w`,
                  sizes: variant === 'hero' ? '(max-width: 760px) 56vw, 29vw' : '(max-width: 1000px) 20rem, 27rem',
                }
              : {})}
            alt={`Portrait of ${site.firstName} ${site.surname}`}
            width={880}
            height={1320}
            decoding="async"
            {...(variant === 'hero' ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
          />
        ) : (
          <div className="monogram" role="img" aria-label={`${site.firstName} ${site.surname} monogram`}>
            <span>S</span>
            <span>M</span>
          </div>
        )}
      </div>
      {variant === 'hero' && (
        <span className="portrait-badge" aria-hidden="true">
          <b>5×</b> Salesforce
          <br />
          certified
        </span>
      )}
    </figure>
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

/**
 * A quiet network of nodes behind the hero, drawn like the architecture diagrams:
 * nearby nodes link up, and links reach towards the pointer. Pauses off-screen; static under reduced motion.
 */
function Network() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = prefersReducedMotion();
    let w = 0,
      h = 0,
      raf = 0,
      visible = true;
    let nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    const pointer = { x: -1e4, y: -1e4 };
    const color = () => getComputedStyle(document.documentElement).getPropertyValue('--net').trim() || '35, 64, 224';

    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, (w * h) / 22000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
      }));
    };

    const draw = () => {
      const c = color();
      ctx.clearRect(0, 0, w, h);
      const link = Math.min(150, w / 7);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reduce) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < link) {
            ctx.strokeStyle = `rgba(${c}, ${0.16 * (1 - d / link)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const dp = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (dp < link * 1.4) {
          ctx.strokeStyle = `rgba(${c}, ${0.32 * (1 - dp / (link * 1.4))})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(${c}, 0.45)`;
        ctx.fillRect(a.x - 1.5, a.y - 1.5, 3, 3);
      }
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };

    size();
    draw();
    const hero = canvas.parentElement!;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      if (reduce) draw();
    };
    const onLeave = () => {
      pointer.x = pointer.y = -1e4;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      size();
      if (reduce) draw();
    });
    ro.observe(canvas);
    const theme = new MutationObserver(() => reduce && draw());
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      theme.disconnect();
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, []);
  return <canvas className="net" ref={ref} aria-hidden="true" />;
}

export function Hero() {
  const time = useJhbTime();
  return (
    <section className="hero" aria-label="Introduction">
      <Network />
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

      <div className="hero-main">
        <div className="hero-copy">
          <p className="hello">
            <span className="hello-wave" aria-hidden="true">
              ✦
            </span>{' '}
            Hi, I’m
          </p>
          <KineticName />
          <p className="hero-statement">
            Salesforce developer who also ships <span className="hl">full‑stack</span> React&nbsp;+&nbsp;Postgres products.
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
