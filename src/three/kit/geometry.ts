import * as THREE from 'three';
import type { NutType, PieceKind } from '../../content/types';
import type { Random } from './random';

export const PIECE_TOP = 0.39;

interface Point2 {
  x: number;
  z: number;
}

export interface PieceGeometry {
  geometry: THREE.ExtrudeGeometry;
  outline: Point2[];
  zMin: number;
  zMax: number;
}

const pieceCache = new Map<PieceKind, PieceGeometry>();
const nutCache = new Map<NutType, THREE.BufferGeometry>();

function pieceShape(kind: PieceKind): THREE.Shape {
  const shape = new THREE.Shape();
  if (kind === 'heart') {
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3) * 0.058;
      const y = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.058;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    return shape;
  }
  if (kind === 'square') {
    const w = 0.8;
    const r = 0.24;
    shape.moveTo(-w + r, -w);
    shape.lineTo(w - r, -w);
    shape.quadraticCurveTo(w, -w, w, -w + r);
    shape.lineTo(w, w - r);
    shape.quadraticCurveTo(w, w, w - r, w);
    shape.lineTo(-w + r, w);
    shape.quadraticCurveTo(-w, w, -w, w - r);
    shape.lineTo(-w, -w + r);
    shape.quadraticCurveTo(-w, -w, -w + r, -w);
    return shape;
  }
  shape.absarc(0, 0, 0.9, 0, Math.PI * 2, false);
  return shape;
}

function smoothNormals(geometry: THREE.BufferGeometry): void {
  const position = geometry.getAttribute('position');
  const normal = geometry.getAttribute('normal');
  const groups = new Map<string, { sum: THREE.Vector3; indices: number[] }>();
  for (let i = 0; i < position.count; i++) {
    const key = `${Math.round(position.getX(i) * 1e3)}_${Math.round(position.getY(i) * 1e3)}_${Math.round(position.getZ(i) * 1e3)}`;
    let group = groups.get(key);
    if (!group) {
      group = { sum: new THREE.Vector3(), indices: [] };
      groups.set(key, group);
    }
    group.sum.x += normal.getX(i);
    group.sum.y += normal.getY(i);
    group.sum.z += normal.getZ(i);
    group.indices.push(i);
  }
  groups.forEach(({ sum, indices }) => {
    sum.normalize();
    indices.forEach((i) => normal.setXYZ(i, sum.x, sum.y, sum.z));
  });
  normal.needsUpdate = true;
}

export function pieceGeometry(kind: PieceKind): PieceGeometry {
  const cached = pieceCache.get(kind);
  if (cached) return cached;
  const shape = pieceShape(kind);
  const points = shape.getPoints(64);
  const box = new THREE.Box2().setFromPoints(points);
  const center = box.getCenter(new THREE.Vector2());
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.5,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.1,
    bevelSegments: 6,
    curveSegments: 64,
  });
  geometry.translate(-center.x, -center.y, -0.25);
  geometry.rotateX(-Math.PI / 2);
  smoothNormals(geometry);
  geometry.computeBoundingBox();
  const bounds = geometry.boundingBox as THREE.Box3;
  const result: PieceGeometry = {
    geometry,
    outline: points.map((p) => ({ x: p.x - center.x, z: -(p.y - center.y) })),
    zMin: bounds.min.z,
    zMax: bounds.max.z,
  };
  pieceCache.set(kind, result);
  return result;
}

export function nutGeometry(type: NutType): THREE.BufferGeometry {
  const cached = nutCache.get(type);
  if (cached) return cached;
  let geometry: THREE.BufferGeometry;
  if (type === 'pistachio') {
    geometry = new THREE.SphereGeometry(1, 18, 12);
    const p = geometry.getAttribute('position');
    for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - 0.25 * p.getZ(i) * p.getZ(i)));
    geometry.scale(0.07, 0.05, 0.125);
  } else if (type === 'almond') {
    geometry = new THREE.SphereGeometry(1, 18, 12);
    const p = geometry.getAttribute('position');
    for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - 0.5 * Math.max(0, p.getZ(i))));
    geometry.scale(0.08, 0.035, 0.14);
  } else if (type === 'cashew') {
    geometry = new THREE.TorusGeometry(0.07, 0.036, 10, 18, Math.PI * 1.15);
    geometry.rotateX(Math.PI / 2);
  } else if (type === 'raisin') {
    geometry = new THREE.IcosahedronGeometry(0.06, 2);
    const p = geometry.getAttribute('position');
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      const z = p.getZ(i);
      const d = 1 + 0.22 * Math.sin(x * 60) * Math.sin(y * 53) * Math.sin(z * 47);
      p.setXYZ(i, x * d, y * d * 0.7, z * d * 1.15);
    }
  } else if (type === 'rose') {
    geometry = new THREE.SphereGeometry(1, 14, 8);
    const p = geometry.getAttribute('position');
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + 0.35 * (p.getX(i) ** 2 - p.getZ(i) ** 2));
    geometry.scale(0.075, 0.014, 0.055);
  } else if (type === 'gold') {
    geometry = new THREE.BoxGeometry(0.075, 0.004, 0.055);
  } else {
    geometry = new THREE.SphereGeometry(1, 16, 10);
    geometry.scale(0.09, 0.035, 0.08);
  }
  geometry.computeVertexNormals();
  nutCache.set(type, geometry);
  return geometry;
}

function insideOutline(outline: Point2[], x: number, z: number): boolean {
  let inside = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const a = outline[i];
    const b = outline[j];
    if (a.z > z !== b.z > z && x < ((b.x - a.x) * (z - a.z)) / (b.z - a.z) + a.x) inside = !inside;
  }
  return inside;
}

export function toppingSpots(kind: PieceKind, count: number, random: Random, inset = 0.8, minGap = 0.17): Point2[] {
  const { outline } = pieceGeometry(kind);
  const xs = outline.map((p) => p.x);
  const zs = outline.map((p) => p.z);
  const [x0, x1, z0, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
  const spots: Point2[] = [];
  for (let tries = 0; spots.length < count && tries < 3000; tries++) {
    const x = x0 + random() * (x1 - x0);
    const z = z0 + random() * (z1 - z0);
    if (!insideOutline(outline, x / inset, z / inset)) continue;
    if (spots.some((p) => Math.hypot(p.x - x, p.z - z) < minGap)) continue;
    spots.push({ x, z });
  }
  return spots;
}
