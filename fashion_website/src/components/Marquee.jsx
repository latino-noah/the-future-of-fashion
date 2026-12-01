import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, reducedMotion } from '../lib/motion.js';

/**
 * Rustige doorlopende band. Draait langzaam mee met de scrollrichting
 * en versnelt heel licht bij snel scrollen, zonder te kantelen.
 */
export default function Marquee({ items, speed = 26 }) {
  const track = useRef(null);

  useEffect(() => {
    if (reducedMotion()) return undefined;
    const el = track.current;
    let x = 0;
    let dir = -1;
    let boost = 0;

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        dir = self.direction === 1 ? -1 : 1;
        boost = Math.min(Math.abs(self.getVelocity()) / 400, 3);
      },
    });

    const tick = (_, dt) => {
      const half = el.scrollWidth / 2;
      x += dir * speed * (1 + boost) * (dt / 1000);
      boost *= 0.95;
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

  const row = items.map((t, i) => (
    <span className="marquee__item" key={i}>
      <span className="marquee__text">{t}</span>
      <span className="marquee__sep" aria-hidden="true" />
    </span>
  ));

  return (
    <div className="marquee" aria-hidden="true">
      <div ref={track} className="marquee__track">
        {row}
        {row}
      </div>
    </div>
  );
}
