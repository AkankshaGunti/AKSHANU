import * as THREE from 'three';

export interface CameraKey {
  position: THREE.Vector3;
  target: THREE.Vector3;
  shiftX: number;
  shiftY: number;
  fov: number;
}

export const ANCHORS = {
  hero: new THREE.Vector3(0, 0, 0),
  collection: new THREE.Vector3(0, 0, -16),
  box: new THREE.Vector3(0, -0.4, -32),
  sisters: new THREE.Vector3(0, 0.3, -46),
};

const at = (anchor: THREE.Vector3, x: number, y: number, z: number) => anchor.clone().add(new THREE.Vector3(x, y, z));

export function cameraKeys(aspect: number): CameraKey[] {
  const { hero, collection, box, sisters } = ANCHORS;
  const keys: CameraKey[] = [
    { position: at(hero, 0, 0.35, 6.6), target: at(hero, 0, 0.05, 0), shiftX: 0.2, shiftY: 0, fov: 32 },
    { position: at(hero, 0.95, 1.35, 2.25), target: at(hero, 0.12, 0.32, 0), shiftX: -0.2, shiftY: 0, fov: 28 },
    { position: at(hero, 0, 0.3, 6.1), target: at(hero, 0, 0.05, 0), shiftX: 0.2, shiftY: 0, fov: 32 },
    { position: at(collection, 0, 1, 8.6), target: at(collection, 0, 0.15, 3), shiftX: -0.18, shiftY: 0, fov: 32 },
    { position: at(box, 0, 5.7, 5.7), target: at(box, 0, 0, 0.25), shiftX: 0.21, shiftY: 0, fov: 32 },
    { position: at(sisters, 0, 0.5, 6.2), target: at(sisters, 0, 0.2, 0), shiftX: -0.18, shiftY: 0, fov: 32 },
    { position: at(sisters, 0, 2.4, 10.5), target: at(sisters, 0, 0.75, 0), shiftX: 0, shiftY: 0, fov: 34 },
  ];
  if (aspect >= 0.9) return keys;
  const pullBack = Math.min(2.15, Math.max(1, 1.04 / aspect));
  return keys.map((key, i) => ({
    ...key,
    position: key.target.clone().add(key.position.clone().sub(key.target).multiplyScalar(pullBack)),
    shiftX: 0,
    shiftY: i === keys.length - 1 ? 0.2 : 0.17,
  }));
}
