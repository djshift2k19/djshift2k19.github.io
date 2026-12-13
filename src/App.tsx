import { useState } from 'react';
import { Diagram } from './components/Diagram';
import { Icon, Placeholder, ThemeToggle, useReveal, useScrollSpy } from './components/ui';
import { awards, certifications, clientWork, skills, timeline } from './data/content';
import { products, type Product } from './data/products';
import { fullName, site } from './data/site';

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Products' },
  { id: 'clients', label: 'Client work' },
  { id: 'experience', label: 'Experience' },
  { id: 'credentials', label: 'Credentials' },
];
const IDS = SECTIONS.map((s) => s.id);

function Sidebar() {
  const active = useScrollSpy(IDS);
  return (
    <header className="side">
      <div>
        <h1 className="name">
          <a href="#top">
            {site.firstName} <Placeholder value={site.surname}>{(v) => v}</Placeholder>
          </a>
        </h1>
        <p className="role">Salesforce Developer · Full-stack</p>
        <p className="pitch">
          I build on Salesforce for banks, manufacturers and logistics companies, and I ship my own React + Postgres
          products.
        </p>
        <p className="status">
          <span className="status-dot" aria-hidden="true" /> Open to developer roles · {site.location}
        </p>

        <nav className="toc" aria-label="Sections">
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={active === s.id ? 'active' : undefined} aria-current={active === s.id ? 'true' : undefined}>
                  <span className="toc-line" aria-hidden="true" />
                  <span className="toc-label">{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="side-foot">
        <ul className="socials" aria-label="Links">
          <li>
            <a className="icon-btn" href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub">{Icon.github}</a>
          </li>
          <Placeholder value={site.linkedin}>
            {(v) => (
              <li>
                <a className="icon-btn" href={v} target="_blank" rel="noreferrer" aria-label="LinkedIn">{Icon.linkedin}</a>
              </li>
            )}
          </Placeholder>
          <Placeholder value={site.email}>
            {(v) => (
              <li>
                <a className="icon-btn" href={`mailto:${v}`} aria-label={`Email ${v}`}>{Icon.mail}</a>
              </li>
            )}
          </Placeholder>
          <li>
            <ThemeToggle />
          </li>
        </ul>
      </div>
    </header>
  );
}

function SectionTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2 className="section-title" id={`${id}-title`}>
      {children}
    </h2>
  );
}

function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <SectionTitle id="about">About</SectionTitle>
      <div className="prose">
        <p>
          I taught myself Salesforce before anyone paid me to write it. In January 2024 I joined{' '}
          <strong>Cloud23</strong>, a Salesforce partner, as an intern. Two years later I’m an{' '}
          <strong>Intermediate Salesforce Developer</strong>, leading builds from solution design to production go-live.
        </p>
        <p>
          Most days I’m in Apex, LWC and Flow: onboarding journeys for an investment bank, quoting for a manufacturer,
          warehouse operations for a logistics company. I care about the parts that are easy to skip, like bulk-safe
          code, user-mode security, real tests and a runbook before release.
        </p>
        <p>
          Partners are moving from pure Salesforce work to custom development, and I’ve moved with them. I now build{' '}
          <strong>full-stack products</strong> in React, TypeScript and PostgreSQL with the same discipline: rules
          enforced where they can’t be bypassed, and tests that prove them.
        </p>
      </div>
      <dl className="skills">
        {skills.map((s) => (
          <div key={s.group}>
            <dt>{s.group}</dt>
            <dd>{s.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ProductRow({ p, open, onToggle }: { p: Product; open: boolean; onToggle: () => void }) {
  const panelId = `${p.id}-panel`;
  return (
    <li className={`row product${open ? ' open' : ''}`} id={p.id} data-reveal>
      <button type="button" className="row-hit" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
        <span className="row-meta">{p.kind}</span>
        <span className="row-main">
          <span className="row-title">
            {p.name}
            <span className="chev" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="m4 6 4 4 4-4" />
              </svg>
            </span>
          </span>
          <span className="row-desc">{p.tagline}</span>
          <span className="pills">
            {p.stack.slice(0, 5).map((s) => (
              <span key={s} className="pill">{s}</span>
            ))}
          </span>
        </span>
      </button>

      <div className="panel" id={panelId} role="region" aria-labelledby={`${p.id}-name`}>
        <div className="panel-inner" inert={!open}>
          <span id={`${p.id}-name`} className="sr-only">{p.name} details</span>
          <div className="panel-grid">
            <div>
              <h3>Problem</h3>
              <p>{p.problem}</p>
            </div>
            <div>
              <h3>What I built</h3>
              <p>{p.built}</p>
            </div>
          </div>
          <figure className="figure">
            <div className="diagram-scroll" tabIndex={0} aria-label={`${p.name} architecture diagram, scrollable`}>
              <Diagram spec={p.diagram} />
            </div>
            <figcaption>Architecture: {p.diagram.title.replace(/ architecture$| pipeline$/i, '')}</figcaption>
          </figure>
          <h3>Highlights</h3>
          <ul className="ticks">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <p className="full-stack">{p.stack.join(' · ')}</p>
          <Placeholder value={p.link}>
            {(href) => (
              <a className="text-link" href={href} target="_blank" rel="noreferrer">
                View project {Icon.arrow}
              </a>
            )}
          </Placeholder>
        </div>
      </div>
    </li>
  );
}

function Products() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="products" className="section" aria-labelledby="products-title">
      <SectionTitle id="products">Products</SectionTitle>
      <p className="lede">Eight things I designed and built myself. Open one for the problem, the architecture and the trade-offs.</p>
      <ol className="rows">
        {products.map((p) => (
          <ProductRow key={p.id} p={p} open={open === p.id} onToggle={() => setOpen(open === p.id ? null : p.id)} />
        ))}
      </ol>
    </section>
  );
}

function ClientWork() {
  return (
    <section id="clients" className="section" aria-labelledby="clients-title">
      <SectionTitle id="clients">Client work</SectionTitle>
      <p className="lede">Builds I delivered at Cloud23, listed by industry. Client names are left out on purpose.</p>
      <ol className="rows">
        {clientWork.map((c) => (
          <li key={c.industry} className="row static" data-reveal>
            <span className="row-meta">{c.industry}</span>
            <div className="row-main">
              <h3 className="row-title">{c.title}</h3>
              <p className="row-desc">{c.summary}</p>
              <ul className="dash">
                {c.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <span className="pills">
                {c.tags.map((t) => (
                  <span key={t} className="pill">{t}</span>
                ))}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <SectionTitle id="experience">Experience</SectionTitle>
      <ol className="rows">
        {[...timeline].reverse().map((t) => (
          <li key={t.when} className="row static" data-reveal>
            <span className="row-meta">{t.when}</span>
            <div className="row-main">
              <h3 className="row-title">
                {t.title}
                {t.org && <span className="at"> · {t.org}</span>}
                {t.current && <span className="now">Current</span>}
              </h3>
              <p className="row-desc">{t.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Credentials() {
  return (
    <section id="credentials" className="section" aria-labelledby="credentials-title">
      <SectionTitle id="credentials">Credentials</SectionTitle>
      <div className="creds" data-reveal>
        <div>
          <h3 className="creds-h">Salesforce certifications</h3>
          <ul className="ticks">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <Placeholder value={site.trailhead}>
            {(href) => (
              <a className="text-link" href={href} target="_blank" rel="noreferrer">
                Verify on Trailhead {Icon.arrow}
              </a>
            )}
          </Placeholder>
        </div>
        <div>
          <h3 className="creds-h">Awards at Cloud23</h3>
          <ul className="awards">
            {awards.map((a) => (
              <li key={a.title}>“{a.title}”</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <SectionTitle id="contact">Contact</SectionTitle>
      <p className="prose-p">
        I’m looking for a developer role where Salesforce and full-stack work meet. Reach me through any of these:
      </p>
      <ul className="contact-list">
        <Placeholder value={site.email}>
          {(v) => (
            <li>
              <a className="text-link" href={`mailto:${v}`}>{v} {Icon.arrow}</a>
            </li>
          )}
        </Placeholder>
        <Placeholder value={site.linkedin}>
          {(v) => (
            <li>
              <a className="text-link" href={v} target="_blank" rel="noreferrer">LinkedIn {Icon.arrow}</a>
            </li>
          )}
        </Placeholder>
        <li>
          <a className="text-link" href={site.github} target="_blank" rel="noreferrer">github.com/djshift2k19 {Icon.arrow}</a>
        </li>
      </ul>
      <p className="colophon">
        Built by {fullName()} with React, TypeScript and Vite. Set in IBM Plex. Hosted on GitHub Pages.
      </p>
    </section>
  );
}

export default function App() {
  useReveal();
  return (
    <div className="shell" id="top">
      <a className="skip" href="#main">Skip to content</a>
      <Sidebar />
      <main id="main">
        <About />
        <Products />
        <ClientWork />
        <Experience />
        <Credentials />
        <Contact />
      </main>
    </div>
  );
}
