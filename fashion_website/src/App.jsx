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

      {/* Gedeeld SVG-filter voor hover-distortie op beelden */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
        <filter id="distort" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.002 0.03" numOctaves="1" seed="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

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

      <div className="grain" aria-hidden="true" />
    </>
  );
}
