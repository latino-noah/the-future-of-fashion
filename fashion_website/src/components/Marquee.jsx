import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, reducedMotion } from '../lib/motion.js';

/**
 * Doorlopende band die reageert op scrollsnelheid en -richting.
 */
export default function Marquee({ items, speed = 40 }) {
  const track = useRef(null);

  useEffect(() => {
    if (reducedMotion()) return undefined;
    const el = track.current;
    let x = 0;
    let dir = -1;
    let boost = 0;
    const skewTo = gsap.quickTo(el, 'skewX', { duration: 0.6, ease: 'power3.out' });

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        dir = self.direction === 1 ? -1 : 1;
        const v = self.getVelocity();
        boost = Math.min(Math.abs(v) / 120, 18);
        skewTo(gsap.utils.clamp(-8, 8, v / -300));
      },
    });

    const tick = (_, dt) => {
      const half = el.scrollWidth / 2;
      x += dir * (speed + boost * 40) * (dt / 1000);
      boost *= 0.92;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      gsap.set(el, { x });
    };
    gsap.ticker.add(tick);
    return () => {
      st.kill();
      gsap.ticker.remove(tick);
    };
  }, [speed]);

  const row = (
    <>
      {items.map((t, i) => (
        <span className="marquee__item" key={i}>
          <span className={i % 2 ? 'serif' : ''}>{t}</span>
          <span className="marquee__sep" aria-hidden="true">Ø</span>
        </span>
      ))}
    </>
  );

  return (
    <div className="marquee" aria-hidden="true">
      <div ref={track} className="marquee__track">
        {row}
        {row}
      </div>
    </div>
  );
}
