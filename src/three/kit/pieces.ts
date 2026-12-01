import * as THREE from 'three';
import type { Chocolate, NutType, PieceKind, Topping } from '../../content/types';
import { NUT_HALF_HEIGHT, TOPPING_MIXES } from '../palette';
import { PIECE_TOP, nutGeometry, pieceGeometry, toppingSpots } from './geometry';
import { chocolateMaterial, nutMaterial } from './materials';
import { pick, seededRandom, type Random } from './random';

export function makeNut(type: NutType, random: Random): THREE.Mesh {
  const mesh = new THREE.Mesh(nutGeometry(type), nutMaterial(type));
  mesh.rotation.set((random() - 0.5) * 0.5, random() * Math.PI * 2, (random() - 0.5) * 0.5);
  return mesh;
}

export function restOnTop(mesh: THREE.Object3D, type: NutType, x: number, z: number): void {
  mesh.position.set(x, PIECE_TOP + NUT_HALF_HEIGHT[type] * 0.55, z);
}

export function makePiece(kind: PieceKind, chocolate: Chocolate, toppings: Topping | NutType[], seed: number, count = 12): THREE.Group {
  const random = seededRandom(seed);
  const mix = Array.isArray(toppings) ? toppings : TOPPING_MIXES[toppings];
  const group = new THREE.Group();
  group.add(new THREE.Mesh(pieceGeometry(kind).geometry, chocolateMaterial(chocolate)));
  toppingSpots(kind, count, random).forEach((spot) => {
    const type = pick(mix, random);
    const nut = makeNut(type, random);
    restOnTop(nut, type, spot.x, spot.z);
    group.add(nut);
  });
  return group;
}

export interface ClusterPiece {
  kind: PieceKind;
  chocolate: Chocolate;
  toppings: Topping | NutType[];
  x: number;
  z: number;
}

export function makeCluster(pieces: ClusterPiece[], seed: number, scale: number): THREE.Group {
  const group = new THREE.Group();
  pieces.forEach((p, i) => {
    const piece = makePiece(p.kind, p.chocolate, p.toppings, seed + i, 9);
    piece.scale.setScalar(scale);
    piece.position.set(p.x, 0, p.z);
    piece.rotation.y = (i - 1) * 0.35;
    group.add(piece);
  });
  return group;
}
