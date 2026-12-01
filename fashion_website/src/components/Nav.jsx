import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, getLenis } from '../lib/motion.js';
import { transitionTo } from '../lib/transition.js';
import { brand, nav, socials } from '../data/content.js';
import Magnetic from './Magnetic.jsx';
import './Nav.css';

export default function Nav({ ready }) {
  const header = useRef(null);
  const overlay = useRef(null);
  const toggle = useRef(null);
  const [open, setOpen] = useState(false);
  const tl = useRef(null);

  // Intro + verbergen bij omlaag scrollen
  useEffect(() => {
    if (!ready) return undefined;
    gsap.fromTo(header.current, { yPercent: -100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.4, delay: 0.6 });
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) =>
        header.current.classList.toggle('is-hidden', self.direction === 1 && self.scroll() > window.innerHeight * 0.6),
    });
    // Kleur van de balk volgt de sectie eronder (data-nav="light" / "cobalt")
    const themed = gsap.utils.toArray('[data-nav]').map((section) =>
      ScrollTrigger.create({
        trigger: section,
        start: 'top top+=40',
        end: 'bottom top+=40',
        onToggle: (self) => {
          if (self.isActive) header.current.dataset.theme = section.dataset.nav;
          else if (header.current.dataset.theme === section.dataset.nav) delete header.current.dataset.theme;
        },
      })
    );
    return () => {
      st.kill();
      themed.forEach((t) => t.kill());
    };
  }, [ready]);

  // Overlay-menu timeline
  useEffect(() => {
    const ctx = gsap.context(() => {
      tl.current = gsap
        .timeline({ paused: true })
        .set(overlay.current, { visibility: 'visible' })
        .fromTo(overlay.current, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'expo.inOut' })
        .from('.menu__link .split-inner', { yPercent: 110, duration: 1, stagger: 0.06 }, '-=0.35')
        .from('.menu__foot > *', { opacity: 0, y: 10, duration: 0.8, stagger: 0.05 }, '-=0.8');
    }, overlay);
    return () => ctx.revert();
  }, []);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return undefined;
    }
    const lenis = getLenis();
    if (open) {
      tl.current.timeScale(1).play();
      lenis?.stop();
      overlay.current.querySelector('a')?.focus({ preventScroll: true });
    } else {
      tl.current.timeScale(1.6).reverse();
      lenis?.start();
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (e, href, label) => {
    e.preventDefault();
    const wasOpen = open;
    setOpen(false);
    if (wasOpen) toggle.current?.focus({ preventScroll: true });
    setTimeout(() => transitionTo(href, label), wasOpen ? 450 : 0);
  };

  return (
    <>
      <header ref={header} className="nav" data-menu={open} style={{ opacity: 0 }}>
        <a href="#top" className="nav__logo" onClick={(e) => go(e, '#top', brand.collectionName)} aria-label="NØX, back to top">
          {brand.name}
        </a>
        <p className="nav__center label">
          {brand.collectionName}, {brand.season}
        </p>
        <nav className="nav__links" aria-label="Primary">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav__link label" onClick={(e) => go(e, item.href, item.label)}>
                  <span className="nav__roll" data-text={item.label}>
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Magnetic
          className="nav__toggle label"
          ref={toggle}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
          strength={0.3}
        >
          <span className="nav__toggle-text">{open ? 'Close' : 'Menu'}</span>
          <span className={`nav__burger${open ? ' is-open' : ''}`} aria-hidden="true">
            <i />
            <i />
          </span>
        </Magnetic>
      </header>

      <div ref={overlay} id="menu" className="menu" aria-hidden={!open} inert={open ? undefined : ''}>
        <nav aria-label="Menu">
          <ul className="menu__list">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="menu__link" onClick={(e) => go(e, item.href, item.label)}>
                  <span className="split-mask">
                    <span className="split-inner">{item.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu__foot">
          <p className="label">
            {brand.atelier}, {brand.city}
          </p>
          <ul className="menu__socials">
            {socials.map((s) => (
              <li key={s.label}>
                <a className="label" href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
