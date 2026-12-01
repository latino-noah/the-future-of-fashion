import { useEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion.js';
import { manifesto } from '../data/content.js';
import { parseRich } from '../components/SplitText.jsx';
import Media from '../components/Media.jsx';
import './Manifesto.css';

/** Merkintroductie: woorden lichten op tijdens het scrollen, met een inline beeld in de zin. */
export default function Manifesto() {
  const root = useRef(null);
  const [before, after] = manifesto.text.split('{img}');
  const plain = manifesto.text.replace('{img}', '—').replace(/\*/g, '');

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion()) return;

      gsap.fromTo(
        '.manifesto__word',
        { opacity: 0.1 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: '.manifesto__text', start: 'top 80%', end: 'bottom 45%', scrub: true },
        }
      );

      gsap.fromTo(
        '.manifesto__inline',
        { width: 0 },
        {
          width: '1.9em',
          ease: 'expo.out',
          scrollTrigger: { trigger: '.manifesto__text', start: 'top 70%', end: 'top 30%', scrub: 1 },
        }
      );

      gsap.from('.manifesto__head > *', {
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 1.2,
        scrollTrigger: { trigger: '.manifesto__head', start: 'top 85%' },
      });
      gsap.from('.manifesto__headrule', {
        scaleX: 0,
        duration: 1.8,
        ease: 'expo.inOut',
        scrollTrigger: { trigger: '.manifesto__head', start: 'top 85%' },
      });

      gsap.from('.manifesto__body .split-inner', {
        yPercent: 110,
        duration: 1.2,
        stagger: 0.012,
        scrollTrigger: { trigger: '.manifesto__body', start: 'top 85%' },
      });

      // Cijfers tellen op
      gsap.utils.toArray('.stat__value').forEach((el) => {
        const end = Number(el.dataset.value);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
          onUpdate: () => (el.textContent = String(Math.round(obj.v)).padStart(el.dataset.value.length, '0')),
        });
      });
      gsap.from('.stat', {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 1.4,
        scrollTrigger: { trigger: '.manifesto__stats', start: 'top 88%' },
      });

      // Verticaal label drijft tegen de scroll in
      gsap.to('.manifesto__vertical', {
        yPercent: -60,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const words = (txt, offset = 0) =>
    parseRich(txt).map((w, i) => (
      <span key={i + offset} className={`manifesto__word${w.italic ? ' serif' : ''}`}>
        {w.text}{' '}
      </span>
    ));

  return (
    <section ref={root} id="atelier" className="manifesto" aria-labelledby="manifesto-title">
      <span className="manifesto__vertical label" aria-hidden="true">
        Atelier NØX — Est. 2019 — Amsterdam
      </span>

      <header className="manifesto__head">
        <span className="label">{manifesto.index}</span>
        <h2 id="manifesto-title" className="label">
          {manifesto.label}
        </h2>
        <span className="manifesto__headrule" aria-hidden="true" />
      </header>

      <p className="manifesto__text">
        <span className="sr-only">{plain}</span>
        <span aria-hidden="true">
          {words(before)}
          <span className="manifesto__inline">
            <Media src={manifesto.inlineImage.src} alt="" />
          </span>{' '}
          {words(after, 100)}
        </span>
      </p>

      <div className="manifesto__foot">
        <p className="manifesto__note label">
          Notes on
          <br />
          method
        </p>
        <p className="manifesto__body">
          {manifesto.body.split(' ').map((w, i) => (
            <span className="split-mask" key={i}>
              <span className="split-inner">{w}&nbsp;</span>
            </span>
          ))}
        </p>
        <dl className="manifesto__stats">
          {manifesto.stats.map((s) => (
            <div className="stat" key={s.label}>
              <dt className="label">{s.label}</dt>
              <dd className="stat__value" data-value={s.value}>
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
