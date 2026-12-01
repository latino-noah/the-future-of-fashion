import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion.js';
import { preloadImage, runPreload } from '../lib/preload.js';
import { brand, preloadImages } from '../data/content.js';
import { MODEL_CONFIG } from '../three/config.js';
import './Loader.css';

const MIN_DURATION = 900; // ms — kort: binnen ~3 s moet de hero in beeld zijn
const pad = (n) => String(Math.round(n)).padStart(3, '0');

/**
 * Cinematische loader met echte voortgang (fonts, eerste beelden, 3D-chunk).
 * Roept `onReveal` aan op het moment dat het doek opengaat, `onDone` als hij weg is.
 */
export default function Loader({ onReveal, onDone }) {
  const root = useRef(null);
  const count = useRef(null);
  const bar = useRef(null);
  const cb = useRef({ onReveal, onDone });
  cb.current = { onReveal, onDone };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.loader__logo .split-inner', { yPercent: 110, duration: 1.4, stagger: 0.08, ease: 'expo.out', delay: 0.1 });
      gsap.from('.loader__meta > *', { opacity: 0, y: 8, duration: 1, stagger: 0.08, delay: 0.3 });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const start = performance.now();
    const shown = { v: 0 };
    let alive = true;

    const render = () => {
      count.current.textContent = pad(shown.v);
      bar.current.style.transform = `scaleX(${shown.v / 100})`;
    };
    const tweenTo = (target, duration = 0.8) =>
      gsap.to(shown, { v: target, duration, ease: 'power2.out', onUpdate: render, overwrite: true });

    const tasks = [
      () => document.fonts?.ready,
      () => import('../three/ModelStage.jsx'),
      // 3D-model alvast in de browsercache, zodat het niet later "inpopt"
      ...(MODEL_CONFIG.url ? [() => fetch(MODEL_CONFIG.url).then((r) => r.arrayBuffer())] : []),
      ...preloadImages.map((src) => () => preloadImage(src)),
    ];

    runPreload(tasks, (p) => {
      if (alive) tweenTo(p * 92);
    }).then(async () => {
      const wait = Math.max(0, (reducedMotion() ? 300 : MIN_DURATION) - (performance.now() - start));
      await new Promise((r) => setTimeout(r, wait));
      if (!alive) return;
      await tweenTo(100, 0.5);
      if (alive) exit();
    });

    function exit() {
      const tl = gsap.timeline({ onComplete: () => cb.current.onDone?.() });
      tl.to('.loader__logo', { skewX: 12, x: 6, duration: 0.06, ease: 'none' })
        .to('.loader__logo', { skewX: -6, x: -4, duration: 0.06, ease: 'none' })
        .to('.loader__logo', { skewX: 0, x: 0, duration: 0.06, ease: 'none' })
        .to('.loader__logo .split-inner', { yPercent: -110, duration: 0.8, stagger: 0.05, ease: 'expo.in' })
        .to('.loader__meta > *, .loader__foot > *', { opacity: 0, duration: 0.4 }, '<')
        .to('.loader__track', { scaleX: 0, transformOrigin: 'right center', duration: 0.7, ease: 'expo.in' }, '<')
        .call(() => cb.current.onReveal?.())
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 1.3, ease: 'expo.inOut' }, '-=0.05');
    }

    return () => {
      alive = false;
    };
  }, []);

  return (
    <div ref={root} className="loader" role="status" aria-live="polite" aria-label="Loading NØX">
      <div className="loader__meta label">
        <span>{brand.atelier}</span>
        <span>
          {brand.collection} — {brand.collectionName}
        </span>
        <span>{brand.season}</span>
      </div>

      <div className="loader__logo" data-text={brand.name} aria-hidden="true">
        {[...brand.name].map((c, i) => (
          <span className="split-mask" key={i}>
            <span className="split-inner">{c}</span>
          </span>
        ))}
      </div>

      <div className="loader__foot">
        <span className="label loader__note">Calibrating light</span>
        <span ref={count} className="loader__count">000</span>
      </div>
      <div className="loader__track">
        <span ref={bar} className="loader__bar" />
      </div>
    </div>
  );
}
