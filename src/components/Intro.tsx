import { useEffect, useState } from 'react';
import { isSet, site } from '../data/site';
import { Portrait } from './Hero';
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
      <p className="stats-note">Tests counted in my own product repositories. Components include ones I extended on client builds.</p>
    </section>
  );
}

const SKILLS: { title: string; icon: string; items: string[] }[] = [
  {
    title: 'Salesforce platform',
    icon: 'M6 15.5h8.5a3.5 3.5 0 0 0 .4-7 4.5 4.5 0 0 0-8.6-1A3.8 3.8 0 0 0 6 15.5z',
    items: ['Apex', 'LWC', 'Flow & Orchestration', 'Visualforce', 'SOQL', 'Sales Cloud', 'Field Service', 'Experience Cloud', 'B2B Commerce', 'Salesforce Maps'],
  },
  {
    title: 'Full-stack',
    icon: 'M7 6 3 10l4 4M13 6l4 4-4 4M11 4.5 9 15.5',
    items: ['React 19', 'TypeScript', 'Next.js', 'Vite', 'Node', 'Fastify & Hono', 'PostgreSQL + RLS', 'Supabase', 'Chrome extensions'],
  },
  {
    title: 'Integrations',
    icon: 'M8 12a3 3 0 0 1 0-4l2-2a3 3 0 0 1 4 4l-1 1M12 8a3 3 0 0 1 0 4l-2 2a3 3 0 0 1-4-4l1-1',
    items: ['REST & Apex REST', 'Named Credentials', 'Platform Events', 'Slack', 'SharePoint', 'DocuSign', 'DocFox', 'AI model APIs'],
  },
  {
    title: 'Delivery & quality',
    icon: 'M4 10.5 8 14.5 16 5.5',
    items: ['Solution design', 'ADRs', 'Release packages', 'Runbooks', 'UAT scripts', 'Apex tests', 'Jest', 'Vitest', 'Playwright', 'SFDX / CLI'],
  },
];

const ABOUT_STATS: [string, string][] = [
  ['3', 'years on Salesforce'],
  ['15+', 'industries'],
  ['9', 'products of my own'],
];

export function About() {
  const details: [string, string, string?][] = [
    ['City', 'Johannesburg'],
    ['Role', `${site.title}, ${site.employer}`],
    ['Email', site.email, `mailto:${site.email}`],
    ['Status', site.availability],
    ['Work', site.workPreference],
    ['Notice', site.noticePeriod],
  ];
  return (
    <>
      <section className="about wrap" aria-labelledby="about-title">
        <div className="about-grid">
          <Portrait variant="about" />
          <div className="about-body">
            <p className="kicker" data-reveal>
              <span className="k-num">01</span> About me
            </p>
            <h2 id="about-title" className="about-big" data-reveal>
              Intern in <span className="hl">January 2024</span>. Leading builds by <span className="hl">January 2026</span>.
            </h2>
            <span className="rule" aria-hidden="true" />
            <p data-reveal>
              I taught myself Salesforce before anyone paid me to write it. At Cloud23, a Salesforce partner, I went from intern to
              Intermediate Salesforce Developer in two years: approvals moved into Slack for a property group, quoting taken to
              go-live for a manufacturer, credit papers for an investment bank.
            </p>
            <p data-reveal>
              As partners move from pure Salesforce work to custom development, I build both sides: on the platform, and off it in
              React and PostgreSQL. Either way, the rules live where they can’t be bypassed, and tests prove them.
            </p>
            <dl className="details" data-reveal>
              {details
                .filter(([, v]) => isSet(v))
                .map(([k, v, href]) => (
                  <div key={k} className={k === 'Email' || k === 'Role' ? 'wide' : undefined}>
                    <dt>{k}</dt>
                    <dd>{href ? <a href={href}>{v}</a> : v}</dd>
                  </div>
                ))}
            </dl>
            <ul className="about-stats" data-reveal>
              {ABOUT_STATS.map(([v, l]) => (
                <li key={l}>
                  <span className="as-v">{v}</span>
                  <span className="as-l">{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="skills wrap" aria-labelledby="skills-title">
        <p className="kicker" data-reveal>
          <span className="k-num">01·b</span> What I do
        </p>
        <h2 id="skills-title" className="display" data-reveal>
          Skills <span className="outline">on and off the platform.</span>
        </h2>
        <ul className="skill-cards">
          {SKILLS.map((g, i) => (
            <li key={g.title} className="skill-card" data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
              <svg viewBox="0 0 20 20" width="30" height="30" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
                <path d={g.icon} />
              </svg>
              <h3>{g.title}</h3>
              <ul className="chips-s">
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

/* ───────────── home: quick tour of the other tabs ───────────── */
const TOUR = [
  { href: '#/work', n: '02', title: 'Work', line: 'Nine products I designed and built, each with its architecture and status.', tone: 'ink', big: true },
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
