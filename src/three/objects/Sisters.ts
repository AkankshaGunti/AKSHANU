import * as THREE from 'three';
import type { Chocolate } from '../../content/types';
import { makePiece } from '../kit/pieces';
import { contactShadow } from '../kit/textures';
import type { SceneState } from '../sceneState';

export class Sisters {
  readonly group = new THREE.Group();
  private readonly hearts: THREE.Group[];
  private readonly satellites: THREE.Group[];

  constructor(anchor: THREE.Vector3) {
    this.group.position.copy(anchor);
    this.hearts = [
      makePiece('heart', 'dark', ['pistachio', 'rose', 'gold', 'pistachio'], 51, 13),
      makePiece('heart', 'white', ['almond', 'rose', 'pistachio'], 52, 13),
    ].map((piece) => {
      const holder = new THREE.Group();
      const tilt = new THREE.Group();
      tilt.rotation.x = 0.72;
      piece.scale.setScalar(0.95);
      tilt.add(piece);
      holder.add(tilt);
      this.group.add(holder);
      return holder;
    });
    const chocolates: Chocolate[] = ['milk', 'dark', 'white', 'milk'];
    this.satellites = chocolates.map((chocolate, i) => {
      const piece = makePiece(i % 2 ? 'square' : 'medallion', chocolate, 'mixed', 60 + i, 7);
      piece.scale.setScalar(0.42);
      piece.rotation.x = 0.6;
      this.group.add(piece);
      return piece;
    });
    const shadow = contactShadow(5, 0.4);
    shadow.position.y = -1.2;
    this.group.add(shadow);
  }

  update(dt: number, time: number, state: SceneState, motion: number): void {
    const a = time * 0.38 * motion + 0.6;
    this.hearts[0].position.set(Math.cos(a), Math.sin(time * 0.8) * 0.08 * motion, Math.sin(a) * 0.55);
    this.hearts[1].position.set(-Math.cos(a), Math.cos(time * 0.8) * 0.08 * motion, -Math.sin(a) * 0.55);
    this.hearts.forEach((heart, i) => (heart.rotation.y = Math.sin(time * 0.5 + i) * 0.5 * motion + state.pointerX * 0.3));
    this.satellites.forEach((piece, i) => {
      const orbit = time * 0.22 * motion + (i * Math.PI) / 2;
      piece.position.set(Math.cos(orbit) * 2.5, 0.4 + Math.sin(time * 0.7 + i) * 0.25 * motion, Math.sin(orbit) * 1.4 - 0.4);
      piece.rotation.y += dt * 0.4 * motion;
    });
  }
}
