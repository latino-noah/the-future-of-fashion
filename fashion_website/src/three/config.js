/**
 * ─────────────────────────────────────────────────────────────
 *  3D MODEL — HIER VERVANG JE DE PLACEHOLDER
 * ─────────────────────────────────────────────────────────────
 *  1. Zet je bestand in /public/models/  (bijv. /public/models/look-07.glb)
 *  2. Vul `url` hieronder in: '/models/look-07.glb'
 *  3. Klaar. Het model wordt automatisch gecentreerd en geschaald.
 *     Finetunen kan met scale / position / rotation.
 *
 *  Staat `url` op null, dan toont de hero de chrome placeholder.
 */
export const MODEL_CONFIG = {
  url: '/models/witte-jurk.glb',

  // Extra correcties bovenop de automatische normalisatie
  scale: 1,
  position: [0, 0, 0],
  rotation: [0, 0, 0],

  // Hoe groot het model wordt na normalisatie (langste zijde, in scene-units)
  fitSize: 2.6,

  // Interactie
  idle: 'sway', // 'sway' = rustig heen en weer wiegen (kleding), 'spin' = continu draaien
  swayAmount: 0.45, // max. uitslag in radialen bij 'sway'
  swaySpeed: 0.35,
  autoRotate: 0.12, // rad/s bij 'spin'
  pointerInfluence: 0.35, // hoe sterk het model de muis volgt
  dragToRotate: true, // slepen met de muis om te draaien (desktop)

  // Speel ingebakken GLB-animaties automatisch af
  playAnimations: true,

  // Materiaal & licht voor je eigen model
  envIntensity: 0.35, // lager = meer schaduw in de plooien (stof), hoger = glanzender
  groundShadow: true, // zachte schaduw onder het model

  // Mobiel: model iets omhoog zodat er onder ruimte is voor headline en knoppen
  mobileLift: 0.95,
};
