import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { awards, certifications, deliverySteps, earlierBuilds, engagements, timeline } from '../data/content';
import { site } from '../data/site';
import { CATS, wall, type Cat } from '../data/wall';
import { awardPhoto, cv, trophyPhoto } from './assets';
import { Arrow, Placeholder, prefersReducedMotion, useJhbTime } from './ui';

const kebab = (s: string) =>
  'c-' + s.replace(/_/g, '-').replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2').replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

/* ───────────── component wall ───────────── */
export function ComponentWall() {
  const [cat, setCat] = useState<Cat | 'all'>('all');
  const [more, setMore] = useState(false);
  const count = cat === 'all' ? wall.length : wall.filter((w) => w.cat === cat).length;
  return (
    <section className="wall-sec wrap" id="components" aria-labelledby="wall-title">
      <p className="kicker" data-reveal>
        <span className="k-num">03·b</span> The full wall
      </p>
      <div className="wall-head">
        <h2 id="wall-title" className="display" data-reveal>
          All {wall.length} <em className="ital">components.</em>
        </h2>
        <p className="wall-intro" data-reveal>
          Components I built or extended across my products and client work. Filter by what they do, and hover any tag to see
          where it shipped. Names that identify a client have been made generic.
        </p>
      </div>

      <div className="wall-filters" role="group" aria-label="Filter components">
        {CATS.map((c) => (
          <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
            {c.label}
          </button>
        ))}
        <p className="wall-count" aria-live="polite">
          <strong>{count}</strong> showing
        </p>
      </div>

      <ul className={`wall${more || cat !== 'all' ? ' expanded' : ''}`} data-reveal>
        {wall.map((w, i) => {
          const on = cat === 'all' || w.cat === cat;
          return (
            <li key={w.name + w.where} className={on ? 'on' : 'off'} style={{ ['--i' as string]: i }} aria-hidden={!on}>
              <span className="chip" tabIndex={on ? 0 : -1} data-where={w.where}>
                <span className="lt">&lt;</span>
                {kebab(w.name)}
                <span className="lt">/&gt;</span>
              </span>
            </li>
          );
        })}
      </ul>
      {!more && cat === 'all' && (
        <button type="button" className="btn btn-line wall-more" onClick={() => setMore(true)}>
          Show all {wall.length}
        </button>
      )}
    </section>
  );
}

/* ───────────── client index ───────────── */
export function Clients({ sub }: { sub: string }) {
  const idx = Math.max(0, engagements.findIndex((e) => e.id === sub));
  const e = engagements[idx];
  const list = useRef<HTMLOListElement>(null);
  const mounted = useRef(false);
  useEffect(() => {
    const ol = list.current;
    const a = ol?.querySelector<HTMLElement>('[aria-current]');
    const smooth = mounted.current && !prefersReducedMotion();
    mounted.current = true;
    if (!ol || !a || ol.scrollWidth <= ol.clientWidth) return;
    const left = a.offsetLeft - (ol.clientWidth - a.offsetWidth) / 2;
    if (smooth) ol.scrollTo({ left, behavior: 'smooth' });
    else ol.scrollLeft = left;
  }, [idx]);

  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="wrap work-head">
        <p className="kicker">
          <span className="k-num">04</span> Client work at Cloud23
        </p>
        <h2 id="clients-title" className="display">
          15+ client orgs. <span className="outline">Zero names dropped.</span>
        </h2>
        <p className="clients-intro">
          The work behind the job title: approvals, quoting, integrations and releases for real businesses, from solution design
          to go-live. Client work is confidential, so each one is described by industry.
        </p>
      </div>

      <div className="wrap work-grid">
        <nav className="picker" aria-label="Client engagements">
          <ol ref={list}>
            {engagements.map((q, i) => (
              <li key={q.id}>
                <a href={`#/clients/${q.id}`} aria-current={q.id === e.id ? 'true' : undefined}>
                  <span className="pk-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="pk-name">{q.industry}</span>
                  <span className="pk-kind">{q.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="dossier" key={e.id} aria-labelledby="dossier-title" aria-live="polite">
          <header className="dos-head">
            <p className="dos-file">
              Case file {String(idx + 1).padStart(2, '0')} / {String(engagements.length).padStart(2, '0')}
            </p>
            <p className="dos-role">{e.role}</p>
          </header>
          <p className="dos-ind">{e.industry}</p>
          <h3 id="dossier-title" className="dos-title">
            {e.title}
          </h3>
          <p className="dos-brief">{e.brief}</p>

          {e.numbers && (
          <dl className="dos-nums">
            {e.numbers.map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd>
                  <span className="m-v">{v}</span>
                  <span className="m-l" aria-hidden="true">
                    {l}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          )}

          <div className="dos-cols">
            <section>
              <h4 className="dos-h">What I delivered</h4>
              <ol className="dos-list">
                {e.delivered.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ol>
            </section>
            <div className="dos-side">
              <section className="dos-hard">
                <h4 className="dos-h">The hard part</h4>
                <p>{e.hardPart}</p>
              </section>
              <section>
                <h4 className="dos-h">Paper trail</h4>
                <ul className="dos-docs">
                  {e.artefacts.map((a) => (
                    <li key={a}>
                      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
                        <path d="M4 1.5h5.5L12.5 4.5v10h-8.5z M9.5 1.5v3h3 M6 8h4.5 M6 10.5h4.5" />
                      </svg>
                      {a}
                    </li>
                  ))}
                </ul>
              </section>
              <p className="dos-tags">{e.tags.join('  /  ')}</p>
            </div>
          </div>
        </article>
      </div>

      <div className="wrap how">
        <p className="kicker" data-reveal>
          <span className="k-num">04·b</span> How I deliver
        </p>
        <ol className="how-steps">
          {deliverySteps.map((d, i) => (
            <li key={d.title} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
              <span className="how-n">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="how-t">{d.title}</h3>
              <p className="how-b">{d.body}</p>
              <ul className="how-a">
                {d.artefacts.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>

      <div className="wrap earlier">
        <p className="kicker" data-reveal>
          <span className="k-num">04·c</span> Earlier builds
        </p>
        <ul className="earlier-grid">
          {earlierBuilds.map((b, i) => (
            <li key={b.title} data-reveal style={{ ['--d' as string]: `${(i % 3) * 60}ms` }}>
              <p className="eb-ind">{b.industry}</p>
              <h3 className="eb-t">{b.title}</h3>
              <p className="eb-l">{b.line}</p>
              <p className="eb-tags">{b.tags.join(' · ')}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── the climb ───────────── */
function Sticker({ text, small }: { text: string; small: string }) {
  const id = 'ring' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const ring = text.length > 22 ? `${text} · ` : `${text} · ${text} · `;
  return (
    <figure className="sticker">
      <svg viewBox="0 0 200 200" aria-hidden="true" className="sticker-ring">
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href={`#${id}`} textLength="488">
            {ring.toUpperCase()}
          </textPath>
        </text>
      </svg>
      <figcaption className="sticker-core">
        <span className="sticker-star" aria-hidden="true">✳</span>
        <span className="sticker-title">“{text}”</span>
        <span className="sticker-small">{small}</span>
      </figcaption>
    </figure>
  );
}

const AWARD_SHOTS = [
  { src: awardPhoto, w: 900, h: 1125, alt: "Shepherd Mlalazi holding his 'The Quiet Assassin' certificate at Cloud23" },
  { src: trophyPhoto, w: 1200, h: 800, alt: 'Shepherd Mlalazi holding the FY27 Top Performer, Development trophy at the Cloud23 2025 annual awards, with two colleagues' },
];

export function Resume() {
  const items = [...timeline].reverse();
  return (
    <section className="resume wrap" aria-labelledby="resume-title">
      <p className="kicker" data-reveal>
        <span className="k-num">01·c</span> Resume
      </p>
      <h2 id="resume-title" className="display" data-reveal>
        Intern to intermediate <em className="ital">in two years.</em>
      </h2>
      {cv && (
        <a className="btn btn-ink resume-cv" href={cv} download={`${site.firstName}-${site.surname}-CV.pdf`} data-reveal>
          Download my CV <Arrow dir="down" />
        </a>
      )}

      <ol className="career">
        {items.map((s) => (
          <li key={s.when} className={`career-row${s.current ? ' now' : ''}`} data-reveal>
            <p className="cr-when">
              {s.when}
              {s.current && <span className="cr-now">Now</span>}
            </p>
            <div className="cr-body">
              <h3 className="cr-title">{s.title}</h3>
              {s.org && <p className="cr-org">{s.org}</p>}
              <p className="cr-text">{s.body}</p>
              {s.points && (
                <ul className="cr-points">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>

      <div className="creds">
        <div className="creds-certs" data-reveal>
          <h3 className="creds-h">
            Salesforce certifications <span className="creds-count">{certifications.length}</span>
          </h3>
          <ol className="cert-list">
            {certifications.map((c, i) => (
              <li key={c}>
                <span className="cert-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="cert-name">{c}</span>
              </li>
            ))}
          </ol>
          <Placeholder value={site.trailhead}>
            {(href) => (
              <a className="text-link verify" href={href} target="_blank" rel="noreferrer">
                Verify all six on Trailhead <Arrow />
              </a>
            )}
          </Placeholder>
        </div>
        <div className="creds-awards" data-reveal>
          <h3 className="creds-h">Awards at Cloud23</h3>
          <ul className="award-cards">
            {awards.map((a, i) => {
              const shot = AWARD_SHOTS[i];
              return (
                <li key={a.title} className={`award-card${shot?.src ? '' : ' no-photo'}`}>
                  {shot?.src && (
                    <img
                      className="award-img"
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.w}
                      height={shot.h}
                      style={{ aspectRatio: `${shot.w} / ${shot.h}` }}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <Sticker text={a.title} small={a.org} />
                  <p className="award-cap">
                    {a.title}
                    <span>{a.org}</span>
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────── contact ───────────── */
function Magnetic({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (e: PointerEvent) => {
    if (prefersReducedMotion() || e.pointerType !== 'mouse') return;
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  return (
    <a
      ref={ref}
      className="magnet"
      href={href}
      onPointerMove={move}
      onPointerLeave={reset}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </a>
  );
}

export function Footer() {
  const time = useJhbTime();
  return (
    <footer className="foot wrap">
      <p>© {new Date().getFullYear()} {site.firstName} {site.surname} · Built with React 19, TypeScript and Vite</p>
      <p>Johannesburg · {time} SAST</p>
      <button type="button" className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })}>
        Back to top <Arrow dir="up" />
      </button>
    </footer>
  );
}

export function Contact() {
  const primary = site.email && !/^\[/.test(site.email) ? `mailto:${site.email}` : site.github;
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <p className="kicker">
          <span className="k-num">05</span> Contact
        </p>
        <h2 id="contact-title" className="contact-big" data-reveal>
          <span>Let’s build</span>
          <span>something</span>
          <span className="outline">together.</span>
        </h2>
        <div className="contact-row">
          <p className="contact-copy" data-reveal>
            I’m looking for a developer role where Salesforce and full-stack work meet. If that sounds like your team, I’d like to
            hear from you.
          </p>
          <Magnetic href={primary} external={primary.startsWith('http')}>
            <span>Say hello</span>
            <Arrow dir="e" />
          </Magnetic>
        </div>
        <ul className="contact-links">
          <Placeholder value={site.email}>
            {(v) => (
              <li>
                <a href={`mailto:${v}`}>
                  <span>Email</span>
                  <span>{v}</span>
                  <Arrow />
                </a>
              </li>
            )}
          </Placeholder>
          <Placeholder value={site.linkedin}>
            {(v) => (
              <li>
                <a href={v} target="_blank" rel="noreferrer">
                  <span>LinkedIn</span>
                  <span>{v.replace(/^https?:\/\/(www\.)?/, '')}</span>
                  <Arrow />
                </a>
              </li>
            )}
          </Placeholder>
          <li>
            <a href={site.github} target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <span>github.com/djshift2k19</span>
              <Arrow />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
