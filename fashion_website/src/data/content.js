/**
 * Alle teksten en beelden op één plek.
 * Afbeeldingen vervangen: zet je eigen bestanden in /public/images/
 * en verander de `src` hieronder naar bijv. '/images/look-01.jpg'.
 * De helper `img()` is alleen voor de tijdelijke Unsplash-placeholders.
 */

const img = (id, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const brand = {
  name: 'NØX',
  atelier: 'Atelier NØX',
  city: 'Amsterdam',
  coords: '52.3676° N — 4.9041° E',
  collection: 'Collection 07',
  collectionName: 'Low Orbit',
  season: 'SS27',
  campaign: 'Synthetic Silence',
};

export const hero = {
  // Grote decoratieve woorden achter het model
  lines: ['LOW', 'ORBIT'],

  /**
   * Vijf headline-varianten, elk met een ander psychologisch mechanisme.
   * Wissel met `activeHeadline` (0–4) om te testen.
   */
  headlines: [
    { trigger: 'Schaarste', text: 'Two hundred dresses. *Then never again.*' },
    { trigger: 'Identiteit', text: 'Made for the ones who *arrive after midnight.*' },
    { trigger: 'Nieuwsgierigheid', text: 'The dress that moves *half a second after you do.*' },
    { trigger: 'Status / exclusiviteit', text: 'Cut by hand. Numbered. *Never restocked.*' },
    { trigger: 'Zintuiglijk verlangen', text: 'Liquid satin, *poured over the shoulders.*' },
  ],
  activeHeadline: 0,

  subheadline:
    'The Null Dress — an off-shoulder maxi in liquid silk satin. Hand-finished in Amsterdam and numbered 001 to 200.',

  cta: {
    primary: { label: 'Reserve your number', href: '#contact' },
    secondary: { label: 'View the collection', href: '#collection' },
  },

  // LET OP: toon alleen wat écht klopt. Pas aan aan het daadwerkelijke aanbod.
  trust: ['Hand-finished in Amsterdam', 'Numbered edition of 200', 'Complimentary tailoring', 'Free EU shipping · 30-day returns'],

  // Detailpunten op het 3D-model (posities in % van de hero, desktop)
  hotspots: [
    { id: '01', title: 'Neckline', text: 'Off-shoulder, hand-rolled edge', x: 52, y: 21 },
    { id: '02', title: 'Fabric', text: 'Liquid silk satin, 22 momme', x: 51.5, y: 46 },
    { id: '03', title: 'Hem', text: 'Bias cut — 4.2 m of fabric', x: 52.5, y: 79 },
  ],

  modelDescription: 'Interactive 3D model of the Null Dress, a white off-shoulder maxi dress in silk satin.',
};

export const manifesto = {
  index: '(01)',
  label: 'The Atelier',
  // `{img}` wordt vervangen door een inline beeld, *woorden* worden serif-cursief
  text:
    'We make clothes for the hour after midnight {img} when the city cools to silver and a body in motion becomes *architecture.* Every seam is a decision. Every silence is *deliberate.*',
  inlineImage: { src: img('1581182800629-7d90925ad072', 600), alt: 'Close-up portrait with wet, slicked hair' },
  body:
    'Founded in 2019 between a tailoring bench and a materials lab, NØX works in editions of no more than two hundred. Nothing is restocked. Nothing goes on sale. When a piece is gone, it becomes a memory of the season it belonged to.',
  stats: [
    { value: '200', label: 'Pieces per edition' },
    { value: '38', label: 'Hours per coat' },
    { value: '00', label: 'Seasons on sale' },
  ],
};

export const looks = [
  {
    id: '01',
    name: 'Null Dress',
    material: 'Liquid silk satin / off-shoulder',
    src: img('1566174053879-31528523f8ae'),
    alt: 'Model in an off-shoulder satin gown, seen in profile',
  },
  {
    id: '02',
    name: 'Orbit Gown',
    material: 'Silk faille / three-metre train',
    src: img('1612336307429-8a898d10e223'),
    alt: 'Model in a gown with a long train in a white studio',
  },
  {
    id: '03',
    name: 'Eclipse Coat',
    material: 'Bonded wool / wide-brim hat',
    src: img('1554412933-514a83d2f3c8'),
    alt: 'Model in a long buttoned coat and wide-brimmed hat',
  },
  {
    id: '04',
    name: 'Halo Gown',
    material: 'Silk tulle / hand-set paillettes',
    src: img('1568252542512-9fe8fe9c87bb'),
    alt: 'Model sweeping out the skirt of a tulle gown',
  },
  {
    id: '05',
    name: 'Static Knit',
    material: 'Merino / reflective yarn',
    src: img('1550639525-c97d455acf70'),
    alt: 'Model in a fine knit turtleneck and long skirt',
  },
  {
    id: '06',
    name: 'Drift Trench',
    material: 'Technical cotton / raw edge',
    src: img('1617019114583-affb34d1b3cd'),
    alt: 'Model in a pale trench coat and sunglasses in bright sun',
  },
];

export const campaign = {
  index: '(03)',
  title: ['Synthetic', 'Silence'],
  intro:
    'Shot over four nights on the Reykjanes peninsula, where the ground is still forming and the light never fully commits.',
  chapters: [
    {
      id: 'I',
      title: 'Cold Light',
      text: 'Silhouettes reduced until only intention remains.',
      src: img('1581044777550-4cfa60707c03', 2000),
      alt: 'Model in voluminous sleeves and sunglasses in an open field',
    },
    {
      id: 'II',
      title: 'Weightless',
      text: 'Fabric that moves a half-second after the body does.',
      src: img('1539008835657-9e8e9680c956', 2000),
      alt: 'Model in a flowing wrap dress caught by the wind',
    },
    {
      id: 'III',
      title: 'Afterimage',
      text: 'What stays on the retina once the figure has left.',
      src: img('1595777457583-95e059d581b8', 2000),
      alt: 'Model mid-turn in a long flowing gown',
    },
  ],
  reveal: {
    src: img('1531123897727-8f129e1688ce', 2400),
    alt: 'Portrait of a model in a white collar',
    caption: 'Chapter IV — The Return',
    quote: 'Nothing here was designed to be noticed. Everything was designed to be remembered.',
  },
};

export const nav = [
  { label: 'Collection', href: '#collection' },
  { label: 'Campaign', href: '#campaign' },
  { label: 'Atelier', href: '#atelier' },
  { label: 'Contact', href: '#contact' },
];

export const socials = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'TikTok', href: 'https://tiktok.com' },
  { label: 'Vimeo', href: 'https://vimeo.com' },
  { label: 'Pinterest', href: 'https://pinterest.com' },
];

export const finale = {
  statement: ['Dressed for', 'what comes', 'after.'],
  contact: 'studio@nox-atelier.com',
};

/** Beelden die de loader vooraf ophaalt (eerste schermen). */
export const preloadImages = [manifesto.inlineImage.src, looks[0].src, looks[1].src];
