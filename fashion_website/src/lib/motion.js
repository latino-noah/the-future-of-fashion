import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'expo.out', duration: 1.2 });

export const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isTouch = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches;

let lenis = null;

/** Smooth scroll (Lenis) gekoppeld aan de GSAP-ticker en ScrollTrigger. */
export function initSmoothScroll() {
  if (lenis || reducedMotion()) return lenis;
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  const raf = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
  lenis._raf = raf;
  return lenis;
}

export function destroySmoothScroll() {
  if (!lenis) return;
  gsap.ticker.remove(lenis._raf);
  lenis.destroy();
  lenis = null;
}

export const getLenis = () => lenis;

export function lockScroll(locked) {
  document.body.classList.toggle('is-loading', locked);
  if (!lenis) return;
  locked ? lenis.stop() : lenis.start();
}

export function scrollToTarget(target, { immediate = false } = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el && target !== 0) return;
  if (lenis) {
    lenis.scrollTo(el ?? 0, { immediate, duration: 1.6, force: true });
  } else {
    const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
    window.scrollTo({ top, behavior: immediate || reducedMotion() ? 'auto' : 'smooth' });
  }
}

export { gsap, ScrollTrigger };
