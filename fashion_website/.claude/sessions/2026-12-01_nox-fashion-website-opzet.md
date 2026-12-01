# 2026-12-01 — NØX fashion website opzet

## Gebouwd
- Vite 4 + React 18 project (Node 16 compatibel)
- Secties: `src/sections/` Hero, Manifesto, Collection, Campaign, Finale
- Componenten: `src/components/` Loader, Cursor, Nav (+overlay menu), Curtain, Magnetic, SplitText, Media, Marquee
- 3D: `src/three/` (config.js = vervangpunt GLB), placeholder = vloeibaar chrome object
- Content centraal in `src/data/content.js`

## Beslissingen
- Custom CSS i.p.v. Tailwind (minder dependencies)
- Geen drei: GLTFLoader + RoomEnvironment direct uit three (kleinere bundle)
- Fonts: Archivo (wdth-as), Instrument Serif, JetBrains Mono
- Beelden monochroom gegraded → geen warme/oranje tinten mogelijk
- Three.js lazy geladen (eigen chunk ~218 kB gzip)

## Volgende stappen / open punten
- Eigen GLB plaatsen in `public/models/` + `config.js`
- Unsplash-placeholders vervangen door campagnebeelden
- Echte social-links en e-mail invullen; nieuwsbriefformulier koppelen
- Testen op echte iOS Safari (SVG-hoverfilter werkt daar mogelijk niet)

## Update — hero rond 3D-jurk + conversie
- `public/models/witte-jurk.glb` actief via `src/three/config.js` (idle: 'sway', envIntensity 0.35, grondschaduw)
- Hero: H1 + subheadline + 2 CTA's + vertrouwensbalk + 3 hotspots; 5 headline-varianten in `content.js` (`activeHeadline`)
- Grote LOW/ORBIT nu donker metaal zodat de witte jurk het lichtste punt is
- Nieuwe Unsplash-foto's (avondjurken/studio) in collectie, campagne en atelier
- Loader korter (min. 900 ms) en laadt de GLB vooraf
- Open: trust-items en "edition of 200" zijn placeholders → controleren met echte gegevens

## Update: kleur, minder "AI-look", video's
- Palet "Reykjanes, 02:00": nachtblauw, kobalt `#2a3bff`, gletsjer, papier, lila (`tokens.css`); semantische vars `--bg/--fg/--muted/--accent`
- Sectiethema's: Manifesto = gletsjer (licht), Collection = papier, Campaign = nacht, Finale + loader + menu = kobalt
- Nav zonder blend-mode; kleur via `data-nav` op secties
- Weg: grain, glitch-loader + teller, (01)-nummering, mono-labels (JetBrains Mono), em-dashes in UI, live klok, ping-hotspots, SVG-hoverdistortie, outline-cijfers
- Serif: Bodoni Moda i.p.v. Instrument Serif
- Video's (Mixkit) in `public/videos/`: 3 hoofdstukken, reveal, inline in manifesto; spelen alleen in beeld, poster bij reduced-motion
