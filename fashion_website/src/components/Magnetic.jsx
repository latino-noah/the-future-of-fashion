import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { gsap, isTouch, reducedMotion } from '../lib/motion.js';

/**
 * Magnetisch element: trekt naar de cursor, veert elastisch terug.
 * Het binnenste `.magnetic__inner` beweegt extra mee voor diepte.
 */
const Magnetic = forwardRef(function Magnetic(
  { as: Tag = 'button', strength = 0.4, className = '', children, ...rest },
  forwarded
) {
  const ref = useRef(null);
  useImperativeHandle(forwarded, () => ref.current);

  useEffect(() => {
    const el = ref.current;
    if (!el || isTouch() || reducedMotion()) return undefined;
    const inner = el.querySelector('.magnetic__inner');
    const ease = { duration: 1, ease: 'elastic.out(1, 0.35)' };
    const xTo = gsap.quickTo(el, 'x', ease);
    const yTo = gsap.quickTo(el, 'y', ease);
    const ixTo = inner && gsap.quickTo(inner, 'x', ease);
    const iyTo = inner && gsap.quickTo(inner, 'y', ease);

    const move = (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo(dx * strength);
      yTo(dy * strength);
      ixTo?.(dx * strength * 0.5);
      iyTo?.(dy * strength * 0.5);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
      ixTo?.(0);
      iyTo?.(0);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [strength]);

  return (
    <Tag ref={ref} className={`magnetic ${className}`} {...rest}>
      <span className="magnetic__inner">{children}</span>
    </Tag>
  );
});

export default Magnetic;
