import { useEffect, useRef, useState } from 'react';
import { gsap, reducedMotion } from '../lib/motion.js';
import { transitionTo } from '../lib/transition.js';
import { brand, finale, nav, socials } from '../data/content.js';
import Magnetic from '../components/Magnetic.jsx';
import Marquee from '../components/Marquee.jsx';
import './Finale.css';

function useAmsterdamTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'Europe/Amsterdam' }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/** Slotstatement + footer. */
export default function Finale() {
  const root = useRef(null);
  const time = useAmsterdamTime();
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion()) return;

      gsap.utils.toArray('.finale__line').forEach((line, i) => {
        gsap.fromTo(
          line,
          { xPercent: i % 2 ? 12 : -12 },
          { xPercent: 0, ease: 'none', scrollTrigger: { trigger: line, start: 'top bottom', end: 'top 35%', scrub: true } }
        );
      });
      gsap.from('.finale__line .split-inner', {
        yPercent: 110,
        duration: 1.6,
        stagger: 0.1,
        scrollTrigger: { trigger: '.finale__statement', start: 'top 75%' },
      });

      gsap.from('.footer__col', {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 1.2,
        scrollTrigger: { trigger: '.footer__grid', start: 'top 90%' },
      });

      gsap.from('.footer__mark .split-inner', {
        yPercent: 100,
        duration: 1.8,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.footer__mark', start: 'top 95%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const go = (e, href, label) => {
    e.preventDefault();
    transitionTo(href, label);
  };

  return (
    <footer ref={root} id="contact" className="finale">
      <Marquee items={['Low Orbit', 'Synthetic Silence', 'SS27', 'Atelier NØX', 'Collection 07', 'Amsterdam']} />

      <div className="finale__statement">
        <span className="label finale__index">(04) — Statement</span>
        <p className="finale__text">
          {finale.statement.map((line, i) => (
            <span className={`finale__line finale__line--${i + 1}`} key={line}>
              <span className="split-mask">
                <span className={`split-inner${i === 1 ? ' serif' : ''}`}>{line}</span>
              </span>
            </span>
          ))}
        </p>
        <Magnetic as="a" href={`mailto:${finale.contact}`} className="finale__cta" strength={0.25}>
          <span className="label">Private appointments</span>
          <span className="finale__mail">{finale.contact}</span>
        </Magnetic>
      </div>

      <div className="footer__grid">
        <nav className="footer__col" aria-label="Footer">
          <h2 className="label footer__h">Index</h2>
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="footer__link" onClick={(e) => go(e, n.href, n.label)}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h2 className="label footer__h">Social</h2>
          <ul>
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="footer__link" target="_blank" rel="noreferrer">
                  {s.label}
                  <span className="footer__arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h2 className="label footer__h">Studio</h2>
          <p className="footer__text">
            {brand.atelier}
            <br />
            {brand.city}, NL
            <br />
            <span className="footer__muted">By appointment only</span>
          </p>
          <p className="label footer__time">
            <span className="footer__pulse" aria-hidden="true" />
            AMS <time>{time}</time>
          </p>
        </div>

        <form
          className="footer__col footer__form"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <h2 className="label footer__h">Transmission</h2>
          <p className="footer__text footer__muted">One letter per season. Nothing more.</p>
          {sent ? (
            <p className="footer__thanks" role="status">
              Received. <span className="serif">Welcome.</span>
            </p>
          ) : (
            <div className="footer__field">
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input id="email" type="email" required placeholder="Email address" autoComplete="email" />
              <Magnetic type="submit" className="footer__submit" strength={0.5} aria-label="Subscribe">
                →
              </Magnetic>
            </div>
          )}
        </form>
      </div>

      <p className="footer__mark" aria-hidden="true">
        {[...brand.name].map((c, i) => (
          <span className="split-mask" key={i}>
            <span className="split-inner">{c}</span>
          </span>
        ))}
      </p>

      <div className="footer__bar label">
        <span>© 2027 {brand.atelier}</span>
        <span className="footer__muted">Made in the hour after midnight</span>
        <Magnetic className="footer__top" onClick={() => transitionTo('#top', brand.collectionName)} strength={0.4}>
          Back to top ↑
        </Magnetic>
      </div>
    </footer>
  );
}
