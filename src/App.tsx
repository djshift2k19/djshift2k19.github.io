import { Cursor, Nav } from './components/Chrome';
import { Hero } from './components/Hero';
import { About, Marquee, Stats } from './components/Intro';
import { Climb, Clients, ComponentWall, Contact } from './components/Sections';
import { useReveal } from './components/ui';
import { Work } from './components/Work';

export default function App() {
  useReveal();
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <Cursor />
      <main id="main">
        <Hero />
        <Marquee />
        <Stats />
        <About />
        <Work />
        <ComponentWall />
        <Clients />
        <Climb />
        <Contact />
      </main>
    </>
  );
}
