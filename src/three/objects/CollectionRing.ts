import * as THREE from 'three';
import { CONCEPTS } from '../../content/catalog';
import type { Chocolate } from '../../content/types';
import { makeCluster, makePiece } from '../kit/pieces';
import { contactShadow } from '../kit/textures';
import type { SceneState } from '../sceneState';

const RADIUS = 3;
const STEP = (Math.PI * 2) / CONCEPTS.length;

function petiteBites(): THREE.Group {
  const group = new THREE.Group();
  const chocolates: Chocolate[] = ['dark', 'milk', 'white'];
  for (let i = 0; i < 6; i++) {
    const piece = makePiece('medallion', chocolates[i % 3], 'mixed', 30 + i, 6);
    piece.scale.setScalar(0.36);
    if (i < 5) {
      const a = (i / 5) * Math.PI * 2;
      piece.position.set(Math.cos(a) * 0.62, 0, Math.sin(a) * 0.62);
    }
    group.add(piece);
  }
  return group;
}

const MAKERS: (() => THREE.Group)[] = [
  () => makePiece('heart', 'milk', ['pistachio', 'pistachio', 'rose', 'pistachio', 'gold'], 11, 15),
  () => makePiece('medallion', 'milk', 'mixed', 12, 15),
  () =>
    makeCluster(
      [
        { kind: 'heart', chocolate: 'dark', toppings: ['pistachio', 'rose', 'gold'], x: -0.56, z: 0.3 },
        { kind: 'medallion', chocolate: 'white', toppings: 'mixed', x: 0.56, z: 0.3 },
        { kind: 'square', chocolate: 'milk', toppings: ['almond', 'almond', 'gold'], x: 0, z: -0.6 },
      ],
      13,
      0.58,
    ),
  () => makePiece('square', 'dark', ['almond', 'almond', 'almond', 'cashew'], 14, 14),
  () => makePiece('square', 'milk', 'mixed', 15, 14),
  petiteBites,
];

interface RingItem {
  holder: THREE.Group;
  piece: THREE.Group;
  angle: number;
}

export class CollectionRing {
  readonly group = new THREE.Group();
  private readonly items: RingItem[];
  private rotation = 0;

  constructor(anchor: THREE.Vector3) {
    this.group.position.copy(anchor);
    this.items = MAKERS.map((make, i) => {
      const angle = i * STEP;
      const holder = new THREE.Group();
      holder.position.set(Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS);
      const piece = make();
      piece.rotation.x = 0.62;
      holder.add(piece);
      const shadow = contactShadow(2.4, 0.45);
      shadow.position.y = -0.95;
      holder.add(shadow);
      this.group.add(holder);
      return { holder, piece, angle };
    });
  }

  update(dt: number, time: number, state: SceneState, motion: number): void {
    const target = -state.edit * (CONCEPTS.length - 1) * STEP;
    this.rotation += (target - this.rotation) * (1 - Math.exp(-dt * 4));
    this.group.rotation.y = this.rotation;
    this.items.forEach((item, i) => {
      const a = item.angle + this.rotation;
      const offset = Math.atan2(Math.sin(a), Math.cos(a));
      const front = Math.max(0, 1 - Math.abs(offset) / STEP);
      item.holder.scale.setScalar(0.78 + 0.32 * front);
      item.piece.rotation.y += dt * (0.15 + 0.45 * front) * motion;
      item.holder.position.y = Math.sin(time * 1.1 + i) * 0.05 * motion;
    });
  }
}
