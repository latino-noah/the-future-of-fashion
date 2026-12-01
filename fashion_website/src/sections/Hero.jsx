import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react';
import { gsap, isTouch, reducedMotion } from '../lib/motion.js';
import { transitionTo } from '../lib/transition.js';
import { brand, hero } from '../data/content.js';
import { sceneState } from '../three/sceneState.js';
import { MODEL_CONFIG } from '../three/config.js';
import SplitText from '../components/SplitText.jsx';
import Magnetic from '../components/Magnetic.jsx';
import './Hero.css';

// 3D staat volledig los van de rest van de site
const ModelStage = lazy(() => import('../three/ModelStage.jsx'));

const Chars = ({ text }) =>
  [...text].map((c, i) => (
    <span className="split-mask" key={i}>
      <span className="split-inner">{c}</span>
    </span>
  ));

export default function Hero({ ready }) {
  const root = useRef(null);
  const light = useRef(null);
  const headline = hero.headlines[hero.activeHeadline] ?? hero.headlines[0];

  // Begintoestand vóór de intro
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.hero__line .split-inner', { yPercent: 115, rotate: 4 });
      gsap.set('.hero__headline .split-inner', { yPercent: 110 });
      gsap.set('.hero__reveal', { opacity: 0, y: 14 });
      gsap.set('.hotspot', { opacity: 0 });
      gsap.set('.hotspot__line', { scaleX: 0 });
      gsap.set('.hero__rule', { scaleX: 0 });
      gsap.set('.hero__light', { opacity: 0 });
    }, root);
    return () => ctx.revert();
  }, []);

  // Intro: binnen ~1,5 s staan headline, model en CTA in beeld
  useEffect(() => {
    if (!ready) return undefined;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .to(sceneState, { intro: 1, duration: 2.4, ease: 'expo.out' }, 0)
        .to('.hero__light', { opacity: 1, duration: 2, ease: 'power2.out' }, 0)
        .to('.hero__line .split-inner', { yPercent: 0, rotate: 0, duration: 1.8, stagger: 0.05 }, 0.1)
        .to('.hero__headline .split-inner', { yPercent: 0, duration: 1.3, stagger: 0.04 }, 0.35)
        .to('.hero__reveal', { opacity: 1, y: 0, duration: 1.1, stagger: 0.06 }, 0.7)
        .to('.hero__rule', { scaleX: 1, duration: 1.2 }, 0.8)
        .to('.hotspot', { opacity: 1, duration: 0.6, stagger: 0.15 }, 1.2)
        .to('.hotspot__line', { scaleX: 1, duration: 0.9, stagger: 0.15, ease: 'expo.inOut' }, 1.25);

      if (reducedMotion()) return;

      // Scroll: titels schuiven uit elkaar, model kantelt en zakt weg
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            onUpdate: (self) => (sceneState.scroll = self.progress),
          },
        })
        .to('.hero__line--1', { xPercent: -18, ease: 'none' }, 0)
        .to('.hero__line--2', { xPercent: 14, ease: 'none' }, 0)
        .to('.hero__meta, .hero__hotspots', { opacity: 0, y: -40, ease: 'none' }, 0)
        .to('.hero__stage', { opacity: 0.2, ease: 'none' }, 0.4);
    }, root);

    // Atmosferisch licht volgt de muis
    let cleanupPointer = () => {};
    if (!isTouch() && !reducedMotion()) {
      const xTo = gsap.quickTo(light.current, 'x', { duration: 2.2, ease: 'power3.out' });
      const yTo = gsap.quickTo(light.current, 'y', { duration: 2.2, ease: 'power3.out' });
      const move = (e) => {
        xTo((e.clientX / window.innerWidth - 0.5) * window.innerWidth * 0.3);
        yTo((e.clientY / window.innerHeight - 0.5) * window.innerHeight * 0.3);
      };
      window.addEventListener('pointermove', move, { passive: true });
      cleanupPointer = () => window.removeEventListener('pointermove', move);
    }

    return () => {
      ctx.revert();
      cleanupPointer();
    };
  }, [ready]);

  const go = (e, href, label) => {
    e.preventDefault();
    transitionTo(href, label);
  };

  return (
    <section ref={root} id="top" className="hero" aria-labelledby="hero-title">
      {/* Achtergrond: raster + spotlicht achter het model */}
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
        <div ref={light} className="hero__light" />
        <div className="hero__floor" />
      </div>

      {/* Decoratieve woorden achter het model */}
      <div className="hero__title" aria-hidden="true">
        <span className="hero__line hero__line--1">
          <Chars text={hero.lines[0]} />
        </span>
        <span className="hero__line hero__line--2">
          <Chars text={hero.lines[1]} />
        </span>
      </div>

      {/* ─── 3D MODEL (zie src/three/config.js) ─── */}
      <Suspense fallback={<div className="hero__stage" />}>
        <ModelStage className="hero__stage" />
      </Suspense>
      <p className="sr-only">{hero.modelDescription}</p>

      {/* Outline-laag vóór het model voor diepte */}
      <div className="hero__title hero__title--outline" aria-hidden="true">
        <span className="hero__line hero__line--1">
          <Chars text={hero.lines[0]} />
        </span>
        <span className="hero__line hero__line--2">
          <Chars text={hero.lines[1]} />
        </span>
      </div>

      {/* Detailpunten op het model */}
      <ul className="hero__hotspots" aria-label="Details of the Null Dress">
        {hero.hotspots.map((h) => (
          <li key={h.id} className="hotspot" style={{ left: `${h.x}%`, top: `${h.y}%` }}>
            <span className="hotspot__dot" aria-hidden="true" />
            <span className="hotspot__line" aria-hidden="true" />
            <span className="hotspot__label">
              <span className="label hotspot__title">
                {h.id} — {h.title}
              </span>
              <span className="hotspot__text">{h.text}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="hero__meta">
        {/* Pitch: headline, waarde, actie */}
        <div className="hero__pitch">
          <SplitText as="h1" id="hero-title" className="hero__headline" text={headline.text} />
          <p className="hero__sub hero__reveal">{hero.subheadline}</p>
          <div className="hero__ctas hero__reveal">
            <Magnetic
              as="a"
              href={hero.cta.primary.href}
              className="btn btn--primary"
              strength={0.25}
              onClick={(e) => go(e, hero.cta.primary.href, 'Reserve')}
            >
              {hero.cta.primary.label}
              <span className="btn__arrow" aria-hidden="true">→</span>
            </Magnetic>
            <a
              href={hero.cta.secondary.href}
              className="btn btn--ghost"
              onClick={(e) => go(e, hero.cta.secondary.href, 'Collection')}
            >
              {hero.cta.secondary.label}
            </a>
          </div>
        </div>

        <div className="hero__col hero__col--tr">
          <span className="hero__rule" />
          <p className="label hero__reveal">
            {brand.collection} — <strong>{brand.collectionName}</strong>
          </p>
          <p className="label hero__reveal">
            <span className="hero__muted">Season</span> {brand.season}
          </p>
        </div>

        {/* Vertrouwen: direct zichtbaar */}
        <ul className="hero__trust hero__reveal" aria-label="Our promise">
          {hero.trust.map((t) => (
            <li key={t} className="label">
              {t}
            </li>
          ))}
        </ul>

        <div className="hero__scroll hero__reveal" aria-hidden="true">
          <span className="label hero__muted">{isTouch() ? 'Touch to explore' : 'Drag to rotate'}</span>
          <span className="hero__scroll-line" />
          <span className="label">Scroll</span>
        </div>

        {!MODEL_CONFIG.url && (
          <span className="hero__placeholder-tag label">[ 3D placeholder — src/three/config.js ]</span>
        )}
      </div>
    </section>
  );
}
