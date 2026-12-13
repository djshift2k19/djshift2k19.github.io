import { useEffect, useRef, useState } from 'react';
import { products, type Product } from '../data/products';
import { Diagram } from './Diagram';
import { isSet } from '../data/site';
import { Arrow, prefersReducedMotion } from './ui';

const TONES = ['paper', 'ink', 'cobalt', 'sand'] as const;
const pad = (n: number) => String(n).padStart(2, '0');

function Card({ p, i, onOpen }: { p: Product; i: number; onOpen: (p: Product) => void }) {
  const tone = TONES[i % TONES.length];
  return (
    <div className={`card tone-${tone}`}>
      <article className="card-in" aria-labelledby={`${p.id}-h`}>
        <div className="card-text">
          <p className="card-top">
            <span>
              {pad(i + 1)} / {pad(products.length)}
            </span>
            <span className="card-tags">
              <span className={`status st-${p.status.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>{p.status}</span>
              <span className="card-kind">{p.kind}</span>
            </span>
          </p>
          <h3 id={`${p.id}-h`} className="card-name">
            {p.name}
          </h3>
          <p className="card-tag">{p.tagline}</p>
          <p className="card-problem">{p.problem}</p>
          <dl className="card-metrics">
            {p.metrics.map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd>
                  <span className="m-v">{v}</span>
                  <span className="m-l" aria-hidden="true">{l}</span>
                </dd>
              </div>
            ))}
          </dl>
          <div className="card-actions">
            <button type="button" className="btn btn-card" onClick={() => onOpen(p)} data-cursor="Read">
              Read the case study <Arrow dir="e" />
            </button>
            {isSet(p.link) ? (
              <a className="card-link" href={p.link} target="_blank" rel="noreferrer">
                Code on GitHub <Arrow />
              </a>
            ) : (
              <span className="card-private">Private repo · walkthrough on request</span>
            )}
          </div>
        </div>
        <div className="card-visual">
          <div className="blueprint" data-reveal>
            <Diagram spec={p.diagram} />
          </div>
          <p className="card-stack">{p.stack.slice(0, 6).join(' · ')}</p>
        </div>
        <span className="card-verb" aria-hidden="true">
          {p.accentWord}
        </span>
      </article>
    </div>
  );
}

function CaseStudy({ p, onClose }: { p: Product | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (p && !d.open) {
      d.showModal();
      document.documentElement.classList.add('locked');
    }
    if (!p && d.open) d.close();
  }, [p]);
  useEffect(() => {
    const d = ref.current;
    const onClosed = () => {
      document.documentElement.classList.remove('locked');
      onClose();
    };
    d?.addEventListener('close', onClosed);
    return () => d?.removeEventListener('close', onClosed);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      className="case"
      aria-labelledby="case-title"
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      {p && (
        <div className="case-in">
          <header className="case-head">
            <p className="case-kind">
              {p.kind} · {p.status} · Case study
            </p>
            <button type="button" className="case-close" onClick={() => ref.current?.close()} aria-label="Close case study">
              <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
              </svg>
            </button>
          </header>
          <h2 id="case-title" className="case-title">
            {p.name}
          </h2>
          <p className="case-tag">{p.tagline}</p>

          <dl className="case-metrics">
            {p.metrics.map(([v, l]) => (
              <div key={l}>
                <dt>{l}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <div className="case-cols">
            <section>
              <h3>The problem</h3>
              <p>{p.problem}</p>
            </section>
            <section>
              <h3>What I built</h3>
              <p>{p.built}</p>
            </section>
          </div>

          <figure className="case-fig">
            <div className="blueprint big" tabIndex={0} aria-label={`${p.name} architecture diagram, scrollable`}>
              <Diagram spec={p.diagram} />
            </div>
            <figcaption>Architecture, simplified. Highlighted box: the core of the system.</figcaption>
          </figure>

          <section>
            <h3>Engineering decisions</h3>
            <ol className="decisions">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ol>
          </section>

          <section>
            <h3>Stack</h3>
            <ul className="case-stack">
              {p.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </section>

          {isSet(p.link) ? (
            <a className="btn btn-ink case-cta" href={p.link} target="_blank" rel="noreferrer">
              Code on GitHub <Arrow />
            </a>
          ) : (
            <p className="case-private">
              The code is in a private repository. I’m happy to walk you through it on a call: <a href="#/contact">get in touch</a>.
            </p>
          )}
        </div>
      )}
    </dialog>
  );
}

export function Work({ sub }: { sub: string }) {
  const [open, setOpen] = useState<Product | null>(null);
  const idx = Math.max(0, products.findIndex((q) => q.id === sub));
  const p = products[idx];
  const prev = products[(idx - 1 + products.length) % products.length];
  const next = products[(idx + 1) % products.length];
  const list = useRef<HTMLOListElement>(null);
  const mounted = useRef(false);
  // On narrow screens the picker is a horizontal strip: keep the chosen chip in view.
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
    <section className="work" aria-labelledby="work-title">
      <div className="wrap work-head">
        <p className="kicker">
          <span className="k-num">02</span> Selected work
        </p>
        <h2 id="work-title" className="display">
          Nine products. <span className="outline">Each one solves a real problem.</span>
        </h2>
      </div>
      <div className="wrap work-grid">
        <nav className="picker" aria-label="Products">
          <ol ref={list}>
            {products.map((q, i) => (
              <li key={q.id}>
                <a href={`#/work/${q.id}`} aria-current={q.id === p.id ? 'true' : undefined}>
                  <span className="pk-n">{pad(i + 1)}</span>
                  <span className="pk-name">{q.name}</span>
                  <span className="pk-kind">{q.kind}</span>
                </a>
              </li>
            ))}
          </ol>
          <p className="picker-note">Salesforce-native platforms, full-stack apps and developer tooling, all my own builds.</p>
        </nav>
        <div className="stage" aria-live="polite">
          <Card key={p.id} p={p} i={idx} onOpen={setOpen} />
          <div className="stage-nav">
            <a href={`#/work/${prev.id}`}>
              <Arrow dir="w" /> {prev.name}
            </a>
            <a href={`#/work/${next.id}`}>
              {next.name} <Arrow dir="e" />
            </a>
          </div>
        </div>
      </div>
      <CaseStudy p={open} onClose={() => setOpen(null)} />
    </section>
  );
}
