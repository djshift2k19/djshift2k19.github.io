import { useEffect, useRef, useState } from 'react';
import { products, type Product } from '../data/products';
import { Diagram } from './Diagram';
import { Arrow, Placeholder } from './ui';

const TONES = ['paper', 'ink', 'cobalt', 'sand'] as const;
const pad = (n: number) => String(n).padStart(2, '0');

function Card({ p, i, onOpen }: { p: Product; i: number; onOpen: (p: Product) => void }) {
  const tone = TONES[i % TONES.length];
  return (
    <li className={`card tone-${tone}`} style={{ ['--i' as string]: i }} id={p.id}>
      <article className="card-in" aria-labelledby={`${p.id}-h`}>
        <div className="card-text">
          <p className="card-top">
            <span>
              {pad(i + 1)} / {pad(products.length)}
            </span>
            <span className="card-kind">{p.kind}</span>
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
            <Placeholder value={p.link}>
              {(href) => (
                <a className="card-link" href={href} target="_blank" rel="noreferrer">
                  Project <Arrow />
                </a>
              )}
            </Placeholder>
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
    </li>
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
            <p className="case-kind">{p.kind} · Case study</p>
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

          <Placeholder value={p.link}>
            {(href) => (
              <a className="btn btn-ink case-cta" href={href} target="_blank" rel="noreferrer">
                Open project <Arrow />
              </a>
            )}
          </Placeholder>
        </div>
      )}
    </dialog>
  );
}

export function Work() {
  const [open, setOpen] = useState<Product | null>(null);
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="wrap work-head">
        <p className="kicker" data-reveal>
          <span className="k-num">02</span> Selected work
        </p>
        <h2 id="work-title" className="display" data-reveal>
          Eight products.
          <br />
          <span className="outline">Designed, built, shipped.</span>
        </h2>
        <p className="work-intro" data-reveal>
          Salesforce-native platforms, full-stack apps and developer tooling, all my own builds. Each card opens a case study with
          the architecture and the decisions behind it.
        </p>
      </div>
      <ol className="stack wrap">
        {products.map((p, i) => (
          <Card key={p.id} p={p} i={i} onOpen={setOpen} />
        ))}
      </ol>
      <CaseStudy p={open} onClose={() => setOpen(null)} />
    </section>
  );
}
