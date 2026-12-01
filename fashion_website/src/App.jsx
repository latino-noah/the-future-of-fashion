import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger, initSmoothScroll, destroySmoothScroll, lockScroll } from './lib/motion.js';
import Loader from './components/Loader.jsx';
import Curtain from './components/Curtain.jsx';
import Nav from './components/Nav.jsx';
import Hero from './sections/Hero.jsx';
import Manifesto from './sections/Manifesto.jsx';
import Collection from './sections/Collection.jsx';
import Campaign from './sections/Campaign.jsx';
import Finale from './sections/Finale.jsx';

export default function App() {
  const [ready, setReady] = useState(false); // doek gaat open → intro-animaties
  const [loaded, setLoaded] = useState(false); // loader volledig weg

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    initSmoothScroll();
    lockScroll(true);
    return destroySmoothScroll;
  }, []);

  const onReveal = useCallback(() => setReady(true), []);
  const onDone = useCallback(() => {
    setLoaded(true);
    lockScroll(false);
    ScrollTrigger.refresh();
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      {!loaded && <Loader onReveal={onReveal} onDone={onDone} />}
      <Curtain />
      <Nav ready={ready} />

      <main id="main">
        <Hero ready={ready} />
        <Manifesto />
        <Collection />
        <Campaign />
      </main>
      <Finale />
    </>
  );
}
