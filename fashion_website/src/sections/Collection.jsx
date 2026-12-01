import { useEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion.js';
import { brand, looks } from '../data/content.js';
import SplitText from '../components/SplitText.jsx';
import Media from '../components/Media.jsx';
import './Collection.css';

/** Editorial collectie in een asymmetrisch raster. */
export default function Collection() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion()) return;

      gsap.from('.collection__title .split-inner', {
        yPercent: 110,
        duration: 1.6,
        stagger: 0.08,
        scrollTrigger: { trigger: '.collection__title', start: 'top 85%' },
      });
      gsap.from('.collection__aside > *', {
        opacity: 0,
        y: 16,
        stagger: 0.1,
        duration: 1.2,
        scrollTrigger: { trigger: '.collection__head', start: 'top 75%' },
      });

      gsap.utils.toArray('.look').forEach((look) => {
        const media = look.querySelector('.look__media');
        const img = look.querySelector('.look__img');
        const par = look.querySelector('.look__parallax');

        // Masker-onthulling: het beeld "scheurt" van onder open
        gsap
          .timeline({ scrollTrigger: { trigger: look, start: 'top 88%' } })
          .fromTo(media, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' })
          .fromTo(img, { scale: 1.4 }, { scale: 1, duration: 2.2, ease: 'expo.out' }, 0.2)
          .from(look.querySelectorAll('.look__cap > *'), { opacity: 0, y: 12, stagger: 0.08, duration: 1 }, 0.8);

        // Parallax binnen het frame
        gsap.fromTo(
          par,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: 'none',
            scrollTrigger: { trigger: look, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );

        // Elk item zweeft met een eigen snelheid voor een gelaagd raster
        const speed = Number(look.dataset.speed || 0);
        if (speed) {
          gsap.to(look, {
            y: speed * -100,
            ease: 'none',
            scrollTrigger: { trigger: look, start: 'top bottom', end: 'bottom top', scrub: true },
          });
        }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="collection" className="collection theme-paper" data-nav="light" aria-labelledby="collection-title">
      <header className="collection__head">
        <SplitText as="h2" id="collection-title" className="collection__title" text="The *Collection*" />
        <div className="collection__aside">
          <p className="label">
            {brand.collection}, {brand.collectionName}
          </p>
          <p className="collection__lede">
            Twelve looks built around a single question: how does a garment behave when nothing pulls it down?
          </p>
          <p className="label collection__count">
            Showing 6 of 12 looks
          </p>
        </div>
      </header>

      <ul className="collection__grid">
        {looks.map((look, i) => (
          <li key={look.id} className={`look look--${i + 1}`} data-speed={[0, 0.35, -0.15, 0.2, 0.45, -0.1][i]}>
            <figure>
              <div className="look__media">
                <div className="look__parallax">
                  <div className="look__zoom">
                    <Media className="look__img" src={look.src} alt={look.alt} />
                  </div>
                </div>
              </div>
              <figcaption className="look__cap">
                <span className="label look__id">Look {look.id}</span>
                <span className="look__name">{look.name}</span>
                <span className="label look__mat">{look.material}</span>
              </figcaption>
            </figure>
          </li>
        ))}
        <li className="collection__quote">
          <p>
            Each piece is produced once, numbered, and <span className="serif">signed</span> inside the left cuff.
          </p>
        </li>
      </ul>
    </section>
  );
}
