import { useEffect, useRef } from 'react';
import { Cursor, Nav, TABS } from './components/Chrome';
import { Hero } from './components/Hero';
import { Showcase } from './components/Showcase';
import { About, Marquee, QuickTour, Stats } from './components/Intro';
import { Clients, ComponentWall, Contact, Footer, Resume } from './components/Sections';
import { Arrow, useReveal, useRoute, type Route } from './components/ui';
import { Work } from './components/Work';
import { site } from './data/site';

function NextTab({ route }: { route: Route }) {
  const i = TABS.findIndex((t) => t.route === route);
  const next = TABS[i + 1];
  if (!next) return null;
  return (
    <nav className="next-tab wrap" aria-label="Next page">
      <a href={`#/${next.route}`} data-cursor="Next">
        <span className="nt-k">Next · {String(i + 1).padStart(2, '0')}</span>
        <span className="nt-name">
          {next.label} <Arrow dir="e" />
        </span>
      </a>
    </nav>
  );
}

export default function App() {
  const { route, sub } = useRoute();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  useReveal(route + '/' + sub);

  // New tab: back to the top, title updated, focus moved for screen readers (not on first load).
  useEffect(() => {
    const tab = TABS.find((t) => t.route === route);
    const name = `${site.firstName} ${site.surname}`;
    document.title = route === 'home' ? `${name} · Salesforce Developer & Full-stack Builder` : `${tab?.label} · ${name}`;
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    main.current?.focus({ preventScroll: true });
  }, [route]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav route={route} />
      <Cursor />
      <main id="main" ref={main} tabIndex={-1}>
        <div className={`page page-${route}`} key={route}>
          {route === 'home' && (
            <>
              <Hero />
              <Marquee />
              <Stats />
              <QuickTour />
            </>
          )}
          {route === 'about' && (
            <>
              <About />
              <Resume />
            </>
          )}
          {route === 'work' && <Work sub={sub} />}
          {route === 'components' && (
            <>
              <Showcase />
              <ComponentWall />
            </>
          )}
          {route === 'clients' && <Clients sub={sub} />}
          {route === 'contact' && <Contact />}
          <NextTab route={route} />
        </div>
      </main>
      <Footer />
    </>
  );
}
