import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/motion.js';
import { campaign } from '../data/content.js';
import SplitText from '../components/SplitText.jsx';
import Media from '../components/Media.jsx';
import './Campaign.css';

/**
 * Campagne: (1) horizontale, vastgezette filmstrook met hoofdstukken,
 * (2) een beeld dat via een clip-path masker het hele scherm opeist.
 */
export default function Campaign() {
  const root = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia(root);

    mm.add(
      {
        desktop: '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
        mobile: '(max-width: 900px) and (prefers-reduced-motion: no-preference)',
      },
      ({ conditions }) => {
        // ---------- Horizontale filmstrook ----------
        if (conditions.desktop) {
          const el = track.current;
          const distance = () => el.scrollWidth - window.innerWidth;

          const scroller = gsap.to(el, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: '.campaign__pin',
              start: 'top top',
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => gsap.set('.campaign__progress-bar', { scaleX: self.progress }),
            },
          });

          gsap.utils.toArray('.chapter').forEach((ch) => {
            const img = ch.querySelector('.chapter__img');
            const num = ch.querySelector('.chapter__num');
            const txt = ch.querySelectorAll('.chapter__text > *');

            gsap.fromTo(img, { xPercent: -8 }, {
              xPercent: 8,
              ease: 'none',
              scrollTrigger: { trigger: ch, containerAnimation: scroller, start: 'left right', end: 'right left', scrub: true },
            });
            gsap.fromTo(ch.querySelector('.chapter__frame'), { clipPath: 'inset(12% 18% 12% 18%)' }, {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: { trigger: ch, containerAnimation: scroller, start: 'left right', end: 'center center', scrub: true },
            });
            gsap.fromTo(num, { xPercent: 60 }, {
              xPercent: -60,
              ease: 'none',
              scrollTrigger: { trigger: ch, containerAnimation: scroller, start: 'left right', end: 'right left', scrub: true },
            });
            gsap.from(txt, {
              y: 30,
              opacity: 0,
              stagger: 0.08,
              duration: 1.2,
              scrollTrigger: { trigger: ch, containerAnimation: scroller, start: 'left 60%' },
            });
          });
        }

        // ---------- Mobiel: verticale hoofdstukken ----------
        if (conditions.mobile) {
          gsap.utils.toArray('.chapter').forEach((ch) => {
            gsap.fromTo(ch.querySelector('.chapter__frame'), { clipPath: 'inset(10% 10% 10% 10%)' }, {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: { trigger: ch, start: 'top 90%', end: 'top 30%', scrub: true },
            });
          });
        }

        // ---------- Gedeeld ----------
        gsap.from('.campaign__title .split-inner', {
          yPercent: 110,
          rotate: 3,
          duration: 1.6,
          stagger: 0.06,
          scrollTrigger: { trigger: '.campaign__intro', start: 'top 80%' },
        });

        // Masker-onthulling: klein venster → volledig scherm, tekst splitst
        gsap
          .timeline({
            scrollTrigger: {
              trigger: '.reveal',
              start: 'top top',
              end: '+=140%',
              pin: true,
              scrub: 1,
            },
          })
          .fromTo('.reveal__frame', { clipPath: 'inset(32% 38% 32% 38%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut' }, 0)
          .fromTo('.reveal__img', { scale: 1.5 }, { scale: 1, ease: 'power2.inOut' }, 0)
          .to('.reveal__word--l', { xPercent: -120, opacity: 0, ease: 'power2.in' }, 0)
          .to('.reveal__word--r', { xPercent: 120, opacity: 0, ease: 'power2.in' }, 0)
          .fromTo('.reveal__quote .split-inner', { yPercent: 110 }, { yPercent: 0, stagger: 0.02, ease: 'expo.out' }, 0.55)
          .fromTo('.reveal__caption', { opacity: 0 }, { opacity: 1 }, 0.7);

        return () => {};
      }
    );

    // Na laden van beelden opnieuw meten
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => {
      window.removeEventListener('load', refresh);
      mm.revert();
    };
  }, []);

  const [w1, w2] = campaign.title;

  return (
    <section ref={root} id="campaign" className="campaign" aria-labelledby="campaign-title">
      {/* ---------- Intro ---------- */}
      <header className="campaign__intro">
        <span className="label campaign__index">{campaign.index} — Campaign SS27</span>
        <h2 id="campaign-title" className="campaign__title">
          <SplitText text={w1} by="char" className="campaign__w1" />
          <SplitText text={`*${w2}*`} by="char" className="campaign__w2" />
        </h2>
        <p className="campaign__lede">{campaign.intro}</p>
      </header>

      {/* ---------- Horizontale filmstrook ---------- */}
      <div className="campaign__pin">
        <div ref={track} className="campaign__track">
          {campaign.chapters.map((ch, i) => (
            <article key={ch.id} className={`chapter chapter--${i + 1}`} aria-label={`Chapter ${ch.id}: ${ch.title}`}>
              <div className="chapter__frame">
                <Media className="chapter__img" src={ch.src} alt={ch.alt} />
              </div>
              <span className="chapter__num" aria-hidden="true">
                {ch.id}
              </span>
              <div className="chapter__text">
                <span className="label">Chapter {ch.id}</span>
                <h3 className="chapter__title">{ch.title}</h3>
                <p>{ch.text}</p>
              </div>
            </article>
          ))}
          <div className="chapter-end" aria-hidden="true">
            <p className="chapter__end">
              Four nights.
              <br />
              <span className="serif">One</span> light.
            </p>
          </div>
        </div>
        <div className="campaign__progress" aria-hidden="true">
          <span className="label">Reykjanes, IS</span>
          <span className="campaign__progress-track">
            <span className="campaign__progress-bar" />
          </span>
          <span className="label">64.0° N</span>
        </div>
      </div>

      {/* ---------- Masker-onthulling ---------- */}
      <div className="reveal">
        <div className="reveal__frame">
          <Media className="reveal__img" src={campaign.reveal.src} alt={campaign.reveal.alt} />
          <div className="reveal__shade" />
        </div>
        <p className="reveal__words" aria-hidden="true">
          <span className="reveal__word reveal__word--l">After</span>
          <span className="reveal__word reveal__word--r serif">image</span>
        </p>
        <div className="reveal__overlay">
          <SplitText as="blockquote" className="reveal__quote" text={campaign.reveal.quote} />
          <p className="reveal__caption label">{campaign.reveal.caption}</p>
        </div>
      </div>
    </section>
  );
}
