import { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { MathUtils, PMREMGenerator } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MODEL_CONFIG } from './config.js';
import { sceneState } from './sceneState.js';
import PlaceholderModel from './PlaceholderModel.jsx';
import CustomModel from './CustomModel.jsx';

/**
 * Losstaande 3D-stage. De rest van de site kent alleen <ModelStage />.
 * Wordt lazy geladen vanuit Hero.jsx, zodat Three.js de eerste paint niet blokkeert.
 */
export default function ModelStage({ className = '' }) {
  const wrap = useRef(null);
  const [visible, setVisible] = useState(true);

  // Alleen renderen wanneer de hero in beeld is (scheelt GPU/batterij)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      rootMargin: '100px',
    });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  // Globale pointer + slepen om te draaien
  useEffect(() => {
    const onMove = (e) => {
      sceneState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const el = wrap.current;
    let dragging = false;
    let lastX = 0;
    const down = (e) => {
      if (!MODEL_CONFIG.dragToRotate || e.pointerType !== 'mouse') return;
      dragging = true;
      lastX = e.clientX;
      el.classList.add('is-dragging');
    };
    const move = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      sceneState.drag.velocity = dx * 0.006;
      sceneState.drag.y += dx * 0.006;
    };
    const up = () => {
      dragging = false;
      el.classList.remove('is-dragging');
    };
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerup', up);
    return () => {
      window.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
  }, []);

  return (
    <div ref={wrap} className={className}>
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        aria-hidden="true"
      >
        <StudioEnvironment />
        <ambientLight intensity={0.12} />
        {/* Key: hard licht van linksboven voor schaduw in de plooien */}
        <directionalLight position={[-4, 5, 3]} intensity={2.2} color="#fbf6ec" />
        {/* Fill: zacht van rechts */}
        <directionalLight position={[4, 1, 2]} intensity={0.35} color="#efe6d4" />
        {/* Rim: tekent het silhouet los van de achtergrond */}
        <directionalLight position={[1, 3, -5]} intensity={1.4} color="#f3e8d0" />
        {/* Kobalt tegenlicht van onderen: de jurk pakt de kleur van de vloer op */}
        <pointLight position={[2.5, -2.5, -2.5]} intensity={22} color="#c9a45c" />
        <Rig>
          <ModelErrorBoundary fallback={<PlaceholderModel />}>
            <Suspense fallback={null}>
              {MODEL_CONFIG.url ? <CustomModel url={MODEL_CONFIG.url} /> : <PlaceholderModel />}
            </Suspense>
          </ModelErrorBoundary>
        </Rig>
      </Canvas>
    </div>
  );
}

/** Neutrale studio-reflecties zonder extern HDR-bestand. */
function StudioEnvironment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

/** Muis, slepen, scroll en intro → beweging van het model. */
function Rig({ children }) {
  const group = useRef();
  const spin = useRef(0);
  const dragOffset = useRef(0);
  // Responsief: op smalle schermen kleiner, zodat de typografie leesbaar blijft
  const fit = useThree((s) => Math.min(1, s.viewport.width / 3.6));

  useFrame(({ clock }, delta) => {
    const g = group.current;
    const { pointer, scroll, drag, intro } = sceneState;
    const k = MODEL_CONFIG.pointerInfluence;
    const sway = MODEL_CONFIG.idle === 'sway';

    // Slepen: traagheid na loslaten; bij 'sway' veert het model langzaam terug naar voren
    dragOffset.current += drag.velocity;
    drag.velocity *= 0.92;
    if (sway && Math.abs(drag.velocity) < 0.001) dragOffset.current *= 0.985;

    let base;
    if (sway) {
      base = Math.sin(clock.elapsedTime * MODEL_CONFIG.swaySpeed) * MODEL_CONFIG.swayAmount;
    } else {
      spin.current += delta * MODEL_CONFIG.autoRotate;
      base = spin.current;
    }

    const lift = (1 - fit) * MODEL_CONFIG.mobileLift;

    g.rotation.y = MathUtils.damp(g.rotation.y, base + dragOffset.current + pointer.x * k + scroll * 1.6, 4, delta);
    g.rotation.x = MathUtils.damp(g.rotation.x, pointer.y * k * 0.25 + scroll * 0.25, 4, delta);
    g.position.x = MathUtils.damp(g.position.x, pointer.x * 0.12, 3, delta);
    g.position.y = MathUtils.damp(g.position.y, lift - pointer.y * 0.08 - (1 - intro) * 0.6 + scroll * 0.9, 3, delta);

    const s = fit * (0.6 + intro * 0.4) * (1 - scroll * 0.3);
    g.scale.setScalar(MathUtils.damp(g.scale.x, s, 4, delta));
  });

  return <group ref={group}>{children}</group>;
}

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err) {
    console.warn('[ModelStage] GLB kon niet laden, placeholder wordt getoond.', err);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
