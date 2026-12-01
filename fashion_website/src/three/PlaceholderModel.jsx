import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { AdditiveBlending, BufferAttribute, BufferGeometry, IcosahedronGeometry } from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * PLACEHOLDER — vloeibaar chrome object.
 * Wordt automatisch vervangen zodra MODEL_CONFIG.url is ingevuld.
 */
export default function PlaceholderModel() {
  return (
    <group name="placeholder-model">
      <LiquidChrome />
      <OrbitRings />
      <Dust />
    </group>
  );
}

function LiquidChrome() {
  const { geometry, base } = useMemo(() => {
    let g = new IcosahedronGeometry(1, 40);
    g.deleteAttribute('normal');
    g.deleteAttribute('uv');
    g = mergeVertices(g);
    g.computeVertexNormals();
    return { geometry: g, base: g.attributes.position.array.slice() };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 0.32;
    const pos = geometry.attributes.position;
    const a = pos.array;
    for (let i = 0; i < a.length; i += 3) {
      const x = base[i];
      const y = base[i + 1];
      const z = base[i + 2];
      const n =
        Math.sin(x * 2.1 + t * 1.3) * Math.cos(y * 2.3 + t) * 0.5 +
        Math.sin(z * 3.1 - t * 1.1 + y * 1.6) * 0.32 +
        Math.sin((x + y - z) * 5 + t * 2.2) * 0.05;
      const s = 1 + n * 0.16;
      a[i] = x * s;
      a[i + 1] = y * s * 1.32;
      a[i + 2] = z * s;
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();
  });

  return (
    <mesh geometry={geometry}>
      <meshPhysicalMaterial
        color="#e6e8ec"
        metalness={1}
        roughness={0.14}
        clearcoat={1}
        clearcoatRoughness={0.06}
        envMapIntensity={2.4}
      />
    </mesh>
  );
}

function OrbitRings() {
  const a = useRef();
  const b = useRef();
  const sat = useRef();
  useFrame(({ clock }, delta) => {
    a.current.rotation.z += delta * 0.08;
    b.current.rotation.z -= delta * 0.05;
    const t = clock.elapsedTime * 0.45;
    sat.current.position.set(Math.cos(t) * 1.95, 0, Math.sin(t) * 1.95);
  });
  return (
    <>
      <group ref={a} rotation={[Math.PI / 2.25, 0.2, 0]}>
        <mesh>
          <torusGeometry args={[1.95, 0.0035, 8, 220]} />
          <meshBasicMaterial color="#f1f0ec" transparent opacity={0.45} />
        </mesh>
        <mesh ref={sat} rotation={[-Math.PI / 2.25, 0, 0]}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshBasicMaterial color="#f1f0ec" />
        </mesh>
      </group>
      <group ref={b} rotation={[Math.PI / 1.7, -0.5, 0.3]}>
        <mesh>
          <torusGeometry args={[2.45, 0.002, 8, 260]} />
          <meshBasicMaterial color="#a1a1a1" transparent opacity={0.25} />
        </mesh>
      </group>
    </>
  );
}

function Dust({ count = 700 }) {
  const ref = useRef();
  const geometry = useMemo(() => {
    const g = new BufferGeometry();
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.3 + Math.random() * 2.6;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      p[i * 3] = r * Math.sin(ph) * Math.cos(th);
      p[i * 3 + 1] = r * Math.cos(ph) * 0.8;
      p[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    }
    g.setAttribute('position', new BufferAttribute(p, 3));
    return g;
  }, [count]);

  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.02;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.014}
        color="#c9ccd1"
        transparent
        opacity={0.7}
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}
