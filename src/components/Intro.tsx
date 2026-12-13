import { useEffect, useState } from 'react';
import { marqueeA, marqueeB, stats } from '../data/wall';
import { prefersReducedMotion, useInView } from './ui';

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const content = (
    <>
      {items.map((t) => (
        <span key={t} className="mq-item">
          {t}
          <span className="mq-star" aria-hidden="true">✳</span>
        </span>
      ))}
    </>
  );
  return (
    <div className={`mq-row${reverse ? ' rev' : ''}`}>
      <div className="mq-track">
        <div className="mq-set">{content}</div>
        <div className="mq-set" aria-hidden="true">{content}</div>
      </div>
    </div>
  );
}

export function Marquee() {
  return (
    <section className="marquee" id="marquee" aria-label="Technologies I work with">
      <Row items={marqueeA} />
      <Row items={marqueeB} reverse />
    </section>
  );
}

function CountUp({ to, run }: { to: number; run: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (prefersReducedMotion()) {
      setN(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const dur = 1400;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setN(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{n}</>;
}

export function Stats() {
  const [ref, inView] = useInView<HTMLDListElement>();
  return (
    <section className="stats wrap" aria-label="By the numbers">
      <dl ref={ref}>
        {stats.map((s, i) => (
          <div key={s.label} className="stat" style={{ ['--i' as string]: i }}>
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="sr-only">
                {s.value}
                {s.suffix}
              </span>
              <span className="stat-num" aria-hidden="true">
                <CountUp to={s.value} run={inView} />
                {s.suffix}
              </span>
              <span className="stat-label" aria-hidden="true">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="stats-note">Counted across the product and client repositories I worked in.</p>
    </section>
  );
}

const WORLDS = {
  platform: {
    title: 'On the platform',
    lines: [
      ['Apex', 'Enterprise patterns, selectors & services, Batch, Queueable, Platform Events'],
      ['LWC', '100+ components: workspaces, editors, wizards, PDF viewers'],
      ['Flow', 'Record-triggered flows and Flow Orchestration with human steps'],
      ['Clouds', 'Sales, Field Service, Experience Cloud, B2B Commerce'],
      ['Delivery', 'SFDX & CLI, solution design, ADRs, runbooks, UAT'],
    ],
  },
  product: {
    title: 'Off the platform',
    lines: [
      ['Frontend', 'React 19, TypeScript, Vite, TanStack Query'],
      ['Backend', 'Node with Express, Fastify and Hono'],
      ['Data', 'PostgreSQL with row-level security, Supabase, SQLite'],
      ['Quality', 'Vitest, Playwright, architecture tests'],
      ['Also', 'Chrome extensions, Docker, PDF pipelines'],
    ],
  },
} as const;

export function About() {
  const [world, setWorld] = useState<keyof typeof WORLDS>('platform');
  return (
    <section className="about wrap" id="about" aria-labelledby="about-title">
      <p className="kicker" data-reveal>
        <span className="k-num">01</span> About
      </p>
      <div className="about-grid">
        <h2 id="about-title" className="about-big" data-reveal>
          Intern in <span className="hl">January 2024</span>. Leading builds by <span className="hl">January 2026</span>. Now
          shipping products of my own.
        </h2>
        <div className="about-body" data-reveal>
          <p>
            I taught myself Salesforce before anyone paid me to write it. At Cloud23, a Salesforce partner, I went from intern to
            Intermediate Salesforce Developer in two years, building onboarding journeys for a bank, quoting for a manufacturer and
            warehouse operations for a logistics company.
          </p>
          <p>
            As partners move from pure Salesforce work to custom development, I build both sides: on the platform, and off it in
            React and PostgreSQL. Either way, the rules live where they can’t be bypassed, and tests prove them.
          </p>

          <div className="worlds">
            <div className="switch" role="group" aria-label="Show skills">
              {(Object.keys(WORLDS) as (keyof typeof WORLDS)[]).map((k) => (
                <button key={k} type="button" aria-pressed={world === k} onClick={() => setWorld(k)}>
                  {WORLDS[k].title}
                </button>
              ))}
              <span className={`switch-thumb ${world}`} aria-hidden="true" />
            </div>
            <dl className="world-list" key={world}>
              {WORLDS[world].lines.map(([k, v], i) => (
                <div key={k} style={{ ['--i' as string]: i }}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
