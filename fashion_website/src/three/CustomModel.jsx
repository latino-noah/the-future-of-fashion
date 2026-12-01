import { useEffect, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { AnimationMixer, Box3, CanvasTexture, Group, Mesh, MeshBasicMaterial, PlaneGeometry, Vector3 } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MODEL_CONFIG } from './config.js';

/**
 * Laadt je eigen GLB/GLTF, centreert het en schaalt het naar `fitSize`.
 * Gecomprimeerd met Draco? Voeg een DRACOLoader toe via de extensions-callback
 * van useLoader (zie README in deze map).
 */
export default function CustomModel({ url }) {
  const gltf = useLoader(GLTFLoader, url);

  const object = useMemo(() => {
    const scene = gltf.scene.clone(true);
    scene.traverse((o) => {
      if (!o.isMesh) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach((m) => {
        if ('envMapIntensity' in m) m.envMapIntensity = MODEL_CONFIG.envIntensity;
      });
    });
    const box = new Box3().setFromObject(scene);
    const size = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());
    scene.position.sub(center);
    const wrapper = new Group();
    wrapper.add(scene);
    const k = MODEL_CONFIG.fitSize / (Math.max(size.x, size.y, size.z) || 1);
    wrapper.scale.setScalar(k);

    // Zachte contactschaduw onder het model
    if (MODEL_CONFIG.groundShadow) {
      const c = document.createElement('canvas');
      c.width = c.height = 128;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, 'rgba(0,0,0,0.75)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
      const shadow = new Mesh(
        new PlaneGeometry(Math.max(size.x, size.z) * 1.4, Math.max(size.x, size.z) * 0.5),
        new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false })
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = -size.y / 2 + 0.001 / k;
      wrapper.add(shadow);
    }
    return wrapper;
  }, [gltf]);

  const mixer = useMemo(() => new AnimationMixer(object), [object]);

  useEffect(() => {
    if (!MODEL_CONFIG.playAnimations || !gltf.animations?.length) return undefined;
    gltf.animations.forEach((clip) => mixer.clipAction(clip).play());
    return () => mixer.stopAllAction();
  }, [gltf, mixer]);

  useFrame((_, delta) => mixer.update(delta));

  return (
    <group
      scale={MODEL_CONFIG.scale}
      position={MODEL_CONFIG.position}
      rotation={MODEL_CONFIG.rotation}
    >
      <primitive object={object} />
    </group>
  );
}
