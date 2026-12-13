import { Diagram } from './components/Diagram';
import { Placeholder, SectionHead, ThemeToggle, useReveal } from './components/ui';
import { awards, certifications, clientWork, skills, timeline } from './data/content';
import { products } from './data/products';
import { fullName, isSet, site } from './data/site';

const pad = (n: number) => String(n).padStart(2, '0');

function Nav() {
  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label={`${fullName()}, back to top`}>
        <span className="brand-mark" aria-hidden="true">S</span>
        <span className="brand-name">{fullName()}</span>
      </a>
      <nav aria-label="Sections">
        <ul>
          <li><a href="#products">Products</a></li>
          <li><a href="#clients">Client work</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      <ThemeToggle />
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <p className="hero-kicker load" style={{ ['--d' as string]: 0 }}>
        <span className="dot" aria-hidden="true" /> {site.firstName} <Placeholder value={site.surname}>{(v) => v}</Placeholder>
        <span className="sep" aria-hidden="true">/</span> {site.role}
        <span className="sep" aria-hidden="true">/</span> {site.location}
      </p>
      <h1 id="hero-title" className="load" style={{ ['--d' as string]: 1 }}>
        Salesforce developer who also ships <em>full-stack</em> React&nbsp;+&nbsp;Postgres products.
      </h1>
      <p className="hero-lede load" style={{ ['--d' as string]: 2 }}>
        By day I build Apex, LWC and Flow solutions for banks, manufacturers and logistics companies. I also design
        and ship my own products, from Salesforce-native platforms to multi-tenant apps with row-level security.
      </p>
      <div className="hero-cta load" style={{ ['--d' as string]: 3 }}>
        <a className="btn btn-solid" href="#products">See the products</a>
        <a className="btn btn-ghost" href="#contact">Get in touch</a>
      </div>

      <dl className="spec load" style={{ ['--d' as string]: 4 }}>
        <div>
          <dt>Platform</dt>
          <dd>Apex · LWC · Flow Orchestration · Experience Cloud · Field Service</dd>
        </div>
        <div>
          <dt>Product</dt>
          <dd>React · TypeScript · Node · PostgreSQL (RLS) · Supabase</dd>
        </div>
        <div>
          <dt>Track record</dt>
          <dd>Intern → Intermediate in two years · 5× Salesforce certified</dd>
        </div>
      </dl>
    </section>
  );
}

function About() {
  return (
    <section className="section about" aria-labelledby="about-title">
      <SectionHead index="01" label="About" id="about-title" title={<>Self-taught, then <em>fast</em>.</>} />
      <div className="about-grid">
        <div className="prose" data-reveal>
          <p>
            I taught myself Salesforce before anyone paid me to write it. In January 2024 I joined Cloud23, a
            Salesforce partner, as an intern. Two years later I’m an Intermediate Salesforce Developer, leading builds
            from solution design to production go-live.
          </p>
          <p>
            Most of my days are spent in Apex, LWC and Flow: onboarding journeys for an investment bank, quoting for a
            manufacturer, warehouse operations for a logistics company. I care about the parts that are easy to skip,
            like bulk-safe code, user-mode security, real tests and a runbook before release.
          </p>
          <p>
            Partners are moving from pure Salesforce work to custom development, and I’ve moved with them. I now build
            full-stack products too, in React, TypeScript and PostgreSQL, with the same discipline: rules enforced where
            they cannot be bypassed, and tests that prove them.
          </p>
        </div>
        <ul className="skills" data-reveal aria-label="Skills">
          {skills.map((s) => (
            <li key={s.group}>
              <h3>{s.group}</h3>
              <p>{s.items.join(' · ')}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section className="section products" id="products" aria-labelledby="products-title">
      <SectionHead
        index="02"
        label="Featured products"
        id="products-title"
        title={<>Things I designed and <em>built</em> myself.</>}
      />
      <ol className="product-index" data-reveal aria-label="Product list">
        {products.map((p, i) => (
          <li key={p.id}>
            <a href={`#${p.id}`}>
              <span className="pi-num">{pad(i + 1)}</span>
              <span className="pi-name">{p.name}</span>
              <span className="pi-kind">{p.kind}</span>
            </a>
          </li>
        ))}
      </ol>

      <div className="product-list">
        {products.map((p, i) => (
          <article key={p.id} id={p.id} className="product" aria-labelledby={`${p.id}-title`} data-reveal>
            <header className="product-head">
              <span className="product-num" aria-hidden="true">{pad(i + 1)}</span>
              <div>
                <p className="product-kind">{p.kind}</p>
                <h3 id={`${p.id}-title`}>{p.name}</h3>
                <p className="product-tagline">{p.tagline}</p>
              </div>
            </header>

            <div className="product-body">
              <div className="product-text">
                <h4>Problem</h4>
                <p>{p.problem}</p>
                <h4>What I built</h4>
                <p>{p.built}</p>
              </div>
              <figure className="product-figure">
                <div className="diagram-scroll" tabIndex={0} aria-label={`${p.name} architecture diagram`}>
                  <Diagram spec={p.diagram} />
                </div>
                <figcaption>
                  <span className="lg lg-ui" /> UI <span className="lg lg-key" /> core <span className="lg lg-data" /> data
                  <span className="lg lg-ext" /> external
                </figcaption>
              </figure>
            </div>

            <div className="product-foot">
              <div>
                <h4>Architecture highlights</h4>
                <ul className="highlights">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Stack</h4>
                <ul className="chips" aria-label={`${p.name} stack`}>
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <Placeholder value={p.link}>
                  {(href) => (
                    <a className="product-link" href={href} target="_blank" rel="noreferrer">
                      View {p.name} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </Placeholder>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ClientWork() {
  return (
    <section className="section clients" id="clients" aria-labelledby="clients-title">
      <SectionHead index="03" label="Client work" id="clients-title" title={<>Delivered for clients at <em>Cloud23</em>.</>} />
      <p className="section-note" data-reveal>
        Client names are left out on purpose. Each card is a build I worked on, described by industry.
      </p>
      <ul className="client-grid">
        {clientWork.map((c) => (
          <li key={c.industry} className="client" data-reveal>
            <p className="client-industry">{c.industry}</p>
            <h3>{c.title}</h3>
            <p className="client-summary">{c.summary}</p>
            <ul className="client-points">
              {c.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <p className="client-tags">{c.tags.join(' · ')}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="exp-title">
      <SectionHead index="04" label="Experience" id="exp-title" title={<>Intern to intermediate in <em>two years</em>.</>} />
      <ol className="timeline">
        {timeline.map((t) => (
          <li key={t.when} className={t.current ? 'current' : undefined} data-reveal>
            <p className="t-when">{t.when}</p>
            <div className="t-body">
              <h3>{t.title}</h3>
              {t.org && <p className="t-org">{t.org}</p>}
              <p>{t.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Credentials() {
  return (
    <section className="section creds" aria-labelledby="creds-title">
      <SectionHead index="05" label="Certifications & awards" id="creds-title" title={<>Certified five times. <em>Recognised</em> twice.</>} />
      <div className="creds-grid">
        <div data-reveal>
          <h3 className="creds-sub">Salesforce certifications</h3>
          <ul className="certs">
            {certifications.map((c) => (
              <li key={c}>
                <span className="cert-badge" aria-hidden="true" />
                Salesforce Certified {c}
              </li>
            ))}
          </ul>
          <Placeholder value={site.trailhead}>
            {(href) => (
              <a className="product-link" href={href} target="_blank" rel="noreferrer">
                Verify on Trailhead <span aria-hidden="true">↗</span>
              </a>
            )}
          </Placeholder>
        </div>
        <div data-reveal>
          <h3 className="creds-sub">Awards</h3>
          <ul className="awards">
            {awards.map((a) => (
              <li key={a.title}>
                <p className="award-title">“{a.title}”</p>
                <p className="award-org">{a.org}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <SectionHead index="06" label="Contact" id="contact-title" title={<>Looking for a developer who can <em>ship</em>?</>} />
      <p className="contact-lede" data-reveal>
        I’m open to developer roles where Salesforce and full-stack work meet. The fastest way to reach me is email.
      </p>
      <ul className="contact-links" data-reveal>
        <Placeholder value={site.email}>
          {(v) => (
            <li>
              <a href={`mailto:${v}`}><span className="cl-k">Email</span><span className="cl-v">{v}</span></a>
            </li>
          )}
        </Placeholder>
        <Placeholder value={site.linkedin}>
          {(v) => (
            <li>
              <a href={v} target="_blank" rel="noreferrer"><span className="cl-k">LinkedIn</span><span className="cl-v">{v.replace(/^https?:\/\/(www\.)?/, '')}</span></a>
            </li>
          )}
        </Placeholder>
        <li>
          <a href={site.github} target="_blank" rel="noreferrer"><span className="cl-k">GitHub</span><span className="cl-v">github.com/djshift2k19</span></a>
        </li>
      </ul>
    </section>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Products />
        <ClientWork />
        <Experience />
        <Credentials />
        <Contact />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} {fullName()} · Johannesburg</p>
        <p>
          Built with React, TypeScript and Vite.{' '}
          {isSet(site.github) && <a href={`${site.github}/djshift2k19.github.io`}>Source</a>}
        </p>
      </footer>
    </>
  );
}
