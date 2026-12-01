# NØX — Low Orbit (SS27)

Experimentele fashion-campagnesite. React + Vite, GSAP/ScrollTrigger, Lenis, Three.js via React Three Fiber.

```bash
npm install
npm run dev
```

> Let op: Node 16 werkt (Vite 4). Bij upgrade naar Vite 5+ is Node 18+ nodig.

## Structuur

```
src/
├── App.jsx              # Loader, cursor, nav, secties
├── data/content.js      # ALLE teksten + beelden (placeholders hier vervangen)
├── lib/                 # motion (GSAP + Lenis), preload, sectie-overgang
├── components/          # Loader, Cursor, Nav, Magnetic, SplitText, Media, Marquee, Curtain
├── sections/            # Hero, Manifesto, Collection, Campaign, Finale (+ CSS per sectie)
├── three/               # 3D-stage, los van de rest — zie three/README.md
└── styles/              # tokens (kleuren, fonts) + base
public/models/           # plek voor je .glb
```

## Snel aanpassen

- **3D-model:** `src/three/config.js` → `url: '/models/jouw-model.glb'`
- **Beelden/teksten:** `src/data/content.js` (zet eigen beelden in `public/images/`)
- **Kleuren/typografie:** `src/styles/tokens.css`

Alle beelden krijgen een monochrome grading (`.media-grade` in `base.css`). Verwijder die klasse voor kleur.

## Toegankelijkheid & performance

- `prefers-reduced-motion`: smooth scroll, pinning en scroll-animaties staan uit.
- Custom cursor en magnetische knoppen alleen op apparaten met muis.
- Three.js wordt lazy geladen en rendert alleen als de hero in beeld is.
- Loader wacht op echte assets (fonts, eerste beelden, 3D-chunk) met een harde limiet van 4,2 s.
