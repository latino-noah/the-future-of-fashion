# 3D-model vervangen

De hero toont nu een **chrome placeholder** (`PlaceholderModel.jsx`).

## Eigen GLB/GLTF toevoegen

1. Zet het bestand in `public/models/`, bijv. `public/models/look-07.glb`.
2. Open `src/three/config.js` en zet:
   ```js
   url: '/models/look-07.glb',
   ```
3. Klaar. Het model wordt automatisch gecentreerd en geschaald (`fitSize`).
   Finetunen met `scale`, `position`, `rotation`.

Laadt het bestand niet? Dan valt de stage terug op de placeholder en staat er een waarschuwing in de console.

## Bestanden

| Bestand | Rol |
|---|---|
| `config.js` | Enige plek die je hoeft aan te passen (url, schaal, interactie) |
| `ModelStage.jsx` | Canvas, belichting, environment, muis/slepen/scroll-rig |
| `CustomModel.jsx` | Laadt je GLB, centreert, speelt animaties af |
| `PlaceholderModel.jsx` | Tijdelijk chrome object — mag weg zodra je model staat |
| `sceneState.js` | Gedeelde waarden tussen GSAP en de scene (`pointer`, `scroll`, `intro`) |

## Scroll-animaties voor je model

`sceneState.scroll` loopt van 0 → 1 terwijl de hero uit beeld scrolt (gezet in `Hero.jsx`).
Lees die waarde in `useFrame` (zie `Rig` in `ModelStage.jsx`) om eigen bewegingen te koppelen.

## Draco-compressie

```js
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
useLoader(GLTFLoader, url, (loader) => {
  const draco = new DRACOLoader();
  draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
  loader.setDRACOLoader(draco);
});
```

## React Three Fiber / drei

De stage is al R3F. Wil je `@react-three/drei` (bijv. `useGLTF`, `Environment`), installeer het dan
apart — het is bewust weggelaten om de bundle klein te houden.
