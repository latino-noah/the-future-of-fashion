import { useEffect, useRef, useState } from 'react';
import { gsap, reducedMotion } from '../lib/motion.js';
import { transitionTo } from '../lib/transition.js';
import { brand, finale, nav, socials } from '../data/content.js';
import Magnetic from '../components/Magnetic.jsx';
import Marquee from '../components/Marquee.jsx';
import Media from '../components/Media.jsx';
import './Finale.css';

/** Slotstatement + footer. */
export default function Finale() {
  const root = useRef(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion()) return;

      // Slotstatement: zegel, haarlijnen en regels komen rustig na elkaar binnen
      gsap
        .timeline({ defaults: { ease: 'expo.out' }, scrollTrigger: { trigger: '.finale__statement', start: 'top 70%' } })
        .from('.finale__seal', { opacity: 0, scale: 0.85, duration: 1.6 }, 0)
        .from('.finale__kicker', { opacity: 0, y: 10, duration: 1.2 }, 0.2)
        .from('.finale__rule', { scaleX: 0, duration: 1.6, ease: 'expo.inOut', stagger: 0.25 }, 0.3)
        .from('.finale__line .split-inner', { yPercent: 110, duration: 1.8, stagger: 0.14 }, 0.5)
        .from('.finale__cta', { opacity: 0, y: 16, duration: 1.2 }, 1.1);

      // Achtergrondvideo zakt trager dan de pagina: subtiele diepte
      gsap.fromTo(
        '.finale__backdrop',
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: '.finale__statement', start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );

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
    <footer ref={root} id="contact" className="finale theme-green" data-nav="green">
      <Marquee items={finale.marquee} />

      <div className="finale__statement">
        <div className="finale__backdrop" aria-hidden="true">
          <Media video={finale.backdrop.video} poster={finale.backdrop.poster} alt="" />
        </div>

        <div className="finale__inner">
          <span className="finale__seal" aria-hidden="true">
            Ø
          </span>
          <p className="label finale__kicker">{finale.kicker}</p>
          <span className="finale__rule" aria-hidden="true" />

          <p className="finale__text">
            {finale.statement.map((line, i) => (
              <span className={`finale__line finale__line--${i + 1}`} key={line}>
                <span className="split-mask">
                  <span className="split-inner">{line}</span>
                </span>
              </span>
            ))}
          </p>

          <span className="finale__rule" aria-hidden="true" />
          <Magnetic as="a" href={`mailto:${finale.contact}`} className="finale__cta" strength={0.2}>
            <span className="label">By private appointment</span>
            <span className="finale__mail">{finale.contact}</span>
          </Magnetic>
        </div>
      </div>

      <div className="footer__grid">
        <nav className="footer__col" aria-label="Footer">
          <h2 className="label footer__h">Explore</h2>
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
        </div>

        <form
          className="footer__col footer__form"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <h2 className="label footer__h">Newsletter</h2>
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
          Back to top
        </Magnetic>
      </div>
    </footer>
  );
}
