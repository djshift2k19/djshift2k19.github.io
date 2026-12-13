import { useEffect, useState } from 'react';
import { marqueeA, marqueeB, stats } from '../data/wall';
import { products } from '../data/products';
import { Arrow, prefersReducedMotion, useInView } from './ui';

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

/* ───────────── home: quick tour of the other tabs ───────────── */
const TOUR = [
  { href: '#/work', n: '02', title: 'Work', line: 'Nine products I designed, built and shipped, each with its architecture.', tone: 'ink', big: true },
  { href: '#/about', n: '01', title: 'About', line: 'Intern to intermediate in two years. The story, the certs, the awards.', tone: 'paper' },
  { href: '#/components', n: '03', title: 'Components', line: '100+ Lightning Web Components, filterable by what they do.', tone: 'sand' },
  { href: '#/clients', n: '04', title: 'Clients', line: 'Seven case files and 11 earlier builds across 15+ industries: approvals, quoting, integrations, go-lives.', tone: 'paper' },
  { href: '#/contact', n: '05', title: 'Contact', line: 'Open to developer roles where Salesforce and full-stack meet.', tone: 'cobalt' },
] as const;

export function QuickTour() {
  return (
    <section className="tour wrap" aria-labelledby="tour-title">
      <p className="kicker" data-reveal>
        <span className="k-num">→</span> Where to next
      </p>
      <h2 id="tour-title" className="sr-only">
        Explore the portfolio
      </h2>
      <ul className="tour-grid">
        {TOUR.map((t, i) => (
          <li key={t.href} className={`tile tone-${t.tone}${'big' in t ? ' tile-big' : ''}`} data-reveal style={{ ['--d' as string]: `${i * 70}ms` }}>
            <a href={t.href} data-cursor="Open">
              <span className="tile-n">{t.n}</span>
              <span className="tile-title">{t.title}</span>
              <span className="tile-line">{t.line}</span>
              {'big' in t && (
                <span className="tile-list" aria-hidden="true">
                  {products.map((p) => (
                    <span key={p.id}>{p.name}</span>
                  ))}
                </span>
              )}
              <span className="tile-go" aria-hidden="true">
                <Arrow dir="e" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
