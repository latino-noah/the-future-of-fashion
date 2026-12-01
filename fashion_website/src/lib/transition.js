import { gsap, reducedMotion, scrollToTarget } from './motion.js';

/**
 * "Pagina-overgang" binnen de one-pager: een doek van kolommen sluit,
 * we springen naar de sectie, en het doek opent weer.
 */
let curtain = null;
let busy = false;

export const registerCurtain = (el) => {
  curtain = el;
};

export function transitionTo(href, label = '') {
  if (!curtain || reducedMotion()) {
    scrollToTarget(href, { immediate: reducedMotion() });
    return;
  }
  if (busy) return;
  busy = true;

  const cols = curtain.querySelectorAll('.curtain__col');
  const text = curtain.querySelector('.curtain__label');
  text.textContent = label;

  gsap
    .timeline({ onComplete: () => (busy = false) })
    .set(curtain, { visibility: 'visible' })
    .fromTo(cols, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.75, stagger: 0.05, ease: 'expo.inOut' })
    .fromTo(text, { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: 'expo.out' }, '-=0.25')
    .call(() => scrollToTarget(href, { immediate: true }))
    .to(text, { yPercent: -110, duration: 0.5, ease: 'expo.in' }, '+=0.2')
    .to(cols, { scaleY: 0, transformOrigin: '50% 0%', duration: 0.8, stagger: 0.05, ease: 'expo.inOut' }, '-=0.1')
    .set(curtain, { visibility: 'hidden' });
}
