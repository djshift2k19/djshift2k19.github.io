import { useId, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { awards, certifications, clientWork, timeline } from '../data/content';
import { site } from '../data/site';
import { CATS, wall, type Cat } from '../data/wall';
import { Arrow, Placeholder, prefersReducedMotion, useInView, useJhbTime } from './ui';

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
          Every component I built across my products and client work. Filter by what they do, and hover any tag to see where
          it shipped. Names that identify a client have been made generic.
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
export function Clients() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="clients wrap" id="clients" aria-labelledby="clients-title">
      <p className="kicker" data-reveal>
        <span className="k-num">04</span> Client work at Cloud23
      </p>
      <h2 id="clients-title" className="display" data-reveal>
        Ten industries. <span className="outline">Zero names dropped.</span>
      </h2>
      <p className="clients-intro" data-reveal>
        Client work is confidential, so each build is listed by industry.
      </p>
      <ol className="index">
        {clientWork.map((c, i) => {
          const isOpen = open === i;
          return (
            <li key={c.industry} className={`ix${isOpen ? ' open' : ''}`} data-reveal>
              <button type="button" className="ix-row" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} data-cursor={isOpen ? 'Close' : 'Open'}>
                <span className="ix-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="ix-ind">{c.industry}</span>
                <span className="ix-title">{c.title}</span>
                <span className="ix-plus" aria-hidden="true" />
              </button>
              <div className="ix-panel">
                <div className="ix-inner" inert={!isOpen}>
                  <p className="ix-sum">{c.summary}</p>
                  <ul className="ix-points">
                    {c.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <p className="ix-tags">{c.tags.join('  /  ')}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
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

export function Climb() {
  const [ref, inView] = useInView<HTMLOListElement>();
  const steps = timeline;
  return (
    <section className="climb wrap" id="climb" aria-labelledby="climb-title">
      <p className="kicker" data-reveal>
        <span className="k-num">01·b</span> The journey
      </p>
      <h2 id="climb-title" className="display" data-reveal>
        Intern to intermediate <span className="outline">in two years.</span>
      </h2>

      <ol className={`steps${inView || prefersReducedMotion() ? ' up' : ''}`} ref={ref}>
        {steps.map((s, i) => (
          <li key={s.when} className={`step${s.current ? ' now' : ''}`} style={{ ['--i' as string]: i, ['--h' as string]: `${34 + i * 22}%` }}>
            <div className="step-bar" aria-hidden="true">
              <span className="step-lvl">L{i}</span>
            </div>
            <div className="step-text">
              <p className="step-when">{s.when}</p>
              <h3>{s.title}</h3>
              {s.org && <p className="step-org">{s.org}</p>}
              <p className="step-body">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="creds">
        <div className="certs-block">
          <h3 className="mini-h" data-reveal>Salesforce certified ×5</h3>
          <ul className="certs" data-reveal>
            {certifications.map((c, i) => (
              <li key={c} className="cert" style={{ ['--r' as string]: `${[-4, 3, -2, 4, -3][i]}deg` }}>
                <span className="cert-top">Salesforce Certified</span>
                <span className="cert-name">{c}</span>
              </li>
            ))}
          </ul>
          <Placeholder value={site.trailhead}>
            {(href) => (
              <a className="text-link" href={href} target="_blank" rel="noreferrer">
                Verify on Trailhead <Arrow />
              </a>
            )}
          </Placeholder>
        </div>
        <div className="awards-block">
          <h3 className="mini-h" data-reveal>Awards at Cloud23</h3>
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
      <p>© {new Date().getFullYear()} {site.firstName} {site.surname}. Designed and built by me.</p>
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
