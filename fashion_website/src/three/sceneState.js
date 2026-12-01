/**
 * Gedeelde, muteerbare state tussen DOM (GSAP/ScrollTrigger) en de 3D-scene.
 * Bewust geen React-state: dit wordt elk frame gelezen in useFrame.
 *
 *  pointer  — genormaliseerde muispositie (-1..1)
 *  scroll   — voortgang van de hero-sectie (0 = bovenaan, 1 = hero uit beeld)
 *  drag     — extra rotatie door slepen
 *  intro    — 0..1, wordt door de intro-animatie opgehoogd
 *
 *  Eigen scroll-animaties voor je model? Lees `sceneState.scroll` in useFrame,
 *  of koppel een extra ScrollTrigger in Hero.jsx die een eigen waarde zet.
 */
export const sceneState = {
  pointer: { x: 0, y: 0 },
  scroll: 0,
  drag: { y: 0, velocity: 0 },
  intro: 0,
};
