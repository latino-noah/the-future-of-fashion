import { useEffect, useRef } from 'react';
import { registerCurtain } from '../lib/transition.js';

export default function Curtain() {
  const ref = useRef(null);
  useEffect(() => registerCurtain(ref.current), []);
  return (
    <div ref={ref} className="curtain" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <span className="curtain__col" key={i} />
      ))}
      <span className="curtain__mask">
        <span className="curtain__label serif" />
      </span>
    </div>
  );
}
