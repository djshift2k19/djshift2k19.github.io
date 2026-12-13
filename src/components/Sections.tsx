import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { awards, certifications, deliverySteps, earlierBuilds, engagements, timeline } from '../data/content';
import { site } from '../data/site';
import { CATS, wall, type Cat } from '../data/wall';
import { cv } from './assets';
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
        <span className="k-num">03</span> The component wall
      </p>
      <div className="wall-head">
        <h2 id="wall-title" className="display" data-reveal>
          {wall.length} Lightning Web Components <span className="outline">later.</span>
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

export function Resume() {
  const items = [...timeline].reverse();
  return (
    <section className="resume wrap" aria-labelledby="resume-title">
      <p className="kicker" data-reveal>
        <span className="k-num">01·c</span> Resume
      </p>
      <h2 id="resume-title" className="display" data-reveal>
        Intern to intermediate <span className="outline">in two years.</span>
      </h2>
      {cv && (
        <a className="btn btn-ink resume-cv" href={cv} download={`${site.firstName}-${site.surname}-CV.pdf`} data-reveal>
          Download my CV <Arrow dir="down" />
        </a>
      )}

      <div className="resume-grid">
        <div>
          <h3 className="col-h" data-reveal>
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
              <path d="M3 7h14v9H3zM7.5 7V4.5h5V7M3 11h14" />
            </svg>
            Experience
          </h3>
          <ol className="tl">
            {items.map((s) => (
              <li key={s.when} className={`tl-item${s.current ? ' now' : ''}`} data-reveal>
                <p className="tl-when">{s.when}</p>
                <h4 className="tl-title">{s.title}</h4>
                {s.org && <p className="tl-org">{s.org}</p>}
                <p className="tl-body">{s.body}</p>
                {s.points && (
                  <ul className="tl-points">
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="creds-col">
          <h3 className="col-h" data-reveal>
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
              <path d="M10 2.5 16 5v4.5c0 3.8-2.6 6.6-6 8-3.4-1.4-6-4.2-6-8V5zM7 10l2 2 4-4" />
            </svg>
            Certifications
          </h3>
          <ol className="tl tl-certs">
            {certifications.map((c) => (
              <li key={c} className="tl-item" data-reveal>
                <p className="tl-when">Salesforce Certified</p>
                <h4 className="tl-title">{c}</h4>
              </li>
            ))}
          </ol>
          <Placeholder value={site.trailhead}>
            {(href) => (
              <a className="text-link verify" href={href} target="_blank" rel="noreferrer" data-reveal>
                Verify all five on Trailhead <Arrow />
              </a>
            )}
          </Placeholder>

          <h3 className="col-h awards-h" data-reveal>
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
              <path d="M10 12.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM7 11.5 6 17.5l4-2 4 2-1-6" />
            </svg>
            Awards at Cloud23
          </h3>
          <div className="stickers" data-reveal>
            {awards.map((a) => (
              <Sticker key={a.title} text={a.title} small={a.org} />
            ))}
          </div>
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
