import { useEffect, useState } from 'react';
import { isSet, site } from '../data/site';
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
    <section className="stats wrap" id="stats" aria-label="By the numbers">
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

const SKILLS: { title: string; items: string[] }[] = [
  {
    title: 'Salesforce platform',
    items: ['Apex', 'LWC', 'Flow & Orchestration', 'Visualforce', 'SOQL', 'Sales Cloud', 'Field Service', 'Experience Cloud', 'B2B Commerce', 'Salesforce Maps'],
  },
  {
    title: 'Full-stack',
    items: ['React 19', 'TypeScript', 'Next.js', 'Vite', 'Node', 'Fastify & Hono', 'PostgreSQL + RLS', 'Supabase', 'Chrome extensions'],
  },
  {
    title: 'Integrations',
    items: ['REST & Apex REST', 'Named Credentials', 'Platform Events', 'Slack', 'SharePoint', 'DocuSign', 'DocFox', 'AI model APIs'],
  },
  {
    title: 'Delivery & quality',
    items: ['Solution design', 'ADRs', 'Release packages', 'Runbooks', 'UAT scripts', 'Apex tests', 'Jest', 'Vitest', 'Playwright', 'SFDX / CLI'],
  },
];

const ABOUT_INTRO = [
  "I'm a Salesforce Developer at Cloud23 in Johannesburg. I taught myself Salesforce, joined Cloud23 as an intern in January 2024, and have been an Intermediate Developer since January 2026.",
  "I work on client projects from start to finish: gathering requirements, designing the solution, building it in Apex, Lightning Web Components and Flow, and supporting UAT through to go-live. I've delivered for an investment bank, a lighting manufacturer, a property group and a logistics company, among others.",
  "I started in admin and business analysis, so I understand the business side as well as the code. That's why I write the user stories, solution designs and runbooks, not just the components.",
  'Outside client work, I build my own products in React, TypeScript and PostgreSQL. I enjoy taking an idea from a blank page to a working app, and it makes me a better Salesforce developer too.',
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
          <div className="about-side">
            <p className="kicker" data-reveal>
              <span className="k-num">01</span> About me
            </p>
          </div>
          <div className="about-body">
            <h2 id="about-title" className="about-big" data-reveal>
              From intern to intermediate developer <em className="ital">in two years.</em>
            </h2>
            <div className="about-cols" data-reveal>
              {ABOUT_INTRO.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="about-figs" data-reveal>
              {ABOUT_STATS.map(([v, l]) => (
                <li key={l}>
                  <span className="as-v">{v}</span>
                  <span className="as-l">{l}</span>
                </li>
              ))}
            </ul>
            <dl className="spec" data-reveal>
              {details
                .filter(([, v]) => isSet(v))
                .map(([k, v, href]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{href ? <a href={href}>{v}</a> : v}</dd>
                  </div>
                ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="skills wrap" aria-labelledby="skills-title">
        <p className="kicker" data-reveal>
          <span className="k-num">01·b</span> What I do
        </p>
        <h2 id="skills-title" className="display" data-reveal>
          Skills <em className="ital">on and off</em> the platform.
        </h2>
        <ol className="ledger">
          {SKILLS.map((g, i) => (
            <li key={g.title} className="ledger-row" data-reveal style={{ ['--d' as string]: `${i * 70}ms` }}>
              <span className="lg-n">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="lg-t">{g.title}</h3>
              <p className="lg-items">
                {g.items.map((it, j) => (
                  <span key={it}>
                    {it}
                    {j < g.items.length - 1 && <span className="lg-sep" aria-hidden="true"> / </span>}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ol>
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
