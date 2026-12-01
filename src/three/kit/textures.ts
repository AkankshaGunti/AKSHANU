import * as THREE from 'three';

type Stops = [number, string][];

const cache = new Map<string, THREE.CanvasTexture>();

function radialTexture(key: string, stops: Stops): THREE.CanvasTexture {
  const cached = cache.get(key);
  if (cached) return cached;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  stops.forEach(([at, color]) => gradient.addColorStop(at, color));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  cache.set(key, texture);
  return texture;
}

export function softDiscTexture(): THREE.CanvasTexture {
  return radialTexture('disc', [
    [0, 'rgba(255,255,255,1)'],
    [0.55, 'rgba(255,255,255,0.55)'],
    [0.8, 'rgba(255,255,255,0.12)'],
    [1, 'rgba(255,255,255,0)'],
  ]);
}

export function contactShadow(size: number, opacity: number): THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> {
  const map = radialTexture('shadow', [
    [0, 'rgba(0,0,0,1)'],
    [0.5, 'rgba(0,0,0,0.45)'],
    [1, 'rgba(0,0,0,0)'],
  ]);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(size, size),
    new THREE.MeshBasicMaterial({ map, transparent: true, opacity, depthWrite: false }),
  );
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}
