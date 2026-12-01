import * as THREE from 'three';
import type { BoxConfig, Chocolate, PieceKind } from '../../content/types';
import { PIECE_TOP } from '../kit/geometry';
import { makePiece } from '../kit/pieces';
import { seededRandom } from '../kit/random';
import { contactShadow } from '../kit/textures';
import type { SceneState } from '../sceneState';

const WIDTH = 3.5;
const WALL = 0.75;
const THICK = 0.08;
const CELL = WIDTH / 3;
const LID_OPEN = -1.95;
const PIECE_SCALE = 0.5;
const SHAPE_CYCLE: PieceKind[] = ['heart', 'square', 'medallion'];
const CHOCOLATE_CYCLE: Chocolate[] = ['dark', 'milk', 'white'];

function backOut(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return t >= 1 ? 1 : 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

export class GiftBox {
  readonly group = new THREE.Group();
  private readonly boxMaterial = new THREE.MeshStandardMaterial({ roughness: 0.62, metalness: 0.05 });
  private readonly ribbonMaterial = new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.15 });
  private readonly linerMaterial = new THREE.MeshStandardMaterial({ color: '#C8A06A', roughness: 0.42, metalness: 0.45 });
  private readonly lid = new THREE.Group();
  private pieces = new THREE.Group();
  private popTime = 0;
  private lidAngle = 0;

  constructor(anchor: THREE.Vector3) {
    this.group.position.copy(anchor);
    const outer = WIDTH + 2 * THICK;
    this.slab(this.group, outer, THICK, outer, 0, THICK / 2, 0, this.boxMaterial);
    this.slab(this.group, WIDTH, 0.01, WIDTH, 0, THICK + 0.006, 0, this.linerMaterial);
    this.slab(this.group, outer, WALL, THICK, 0, WALL / 2, WIDTH / 2 + THICK / 2, this.boxMaterial);
    this.slab(this.group, outer, WALL, THICK, 0, WALL / 2, -WIDTH / 2 - THICK / 2, this.boxMaterial);
    this.slab(this.group, THICK, WALL, WIDTH, WIDTH / 2 + THICK / 2, WALL / 2, 0, this.boxMaterial);
    this.slab(this.group, THICK, WALL, WIDTH, -WIDTH / 2 - THICK / 2, WALL / 2, 0, this.boxMaterial);
    [-1, 1].forEach((k) => {
      this.slab(this.group, WIDTH, 0.24, 0.03, 0, THICK + 0.12, (k * WIDTH) / 6, this.linerMaterial);
      this.slab(this.group, 0.03, 0.24, WIDTH, (k * WIDTH) / 6, THICK + 0.12, 0, this.linerMaterial);
    });
    this.slab(this.group, 0.34, WALL + 0.01, THICK + 0.01, 0, WALL / 2, WIDTH / 2 + THICK / 2, this.ribbonMaterial);
    this.buildLid(outer + 0.08);

    const shadow = contactShadow(6.2, 0.5);
    this.group.add(shadow);
    this.group.add(this.pieces);
  }

  private slab(parent: THREE.Object3D, w: number, h: number, d: number, x: number, y: number, z: number, material: THREE.Material): void {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
  }

  private buildLid(size: number): void {
    const height = 0.22;
    const centerZ = size / 2 - 0.04;
    this.lid.position.set(0, WALL, -WIDTH / 2 - THICK);
    this.group.add(this.lid);
    this.slab(this.lid, size, height, size, 0, height / 2, centerZ, this.boxMaterial);
    this.slab(this.lid, 0.34, height + 0.02, size + 0.02, 0, height / 2, centerZ, this.ribbonMaterial);
    this.slab(this.lid, size + 0.02, height + 0.02, 0.34, 0, height / 2, centerZ, this.ribbonMaterial);
    const loop = new THREE.TorusGeometry(0.3, 0.07, 12, 28);
    [-1, 1].forEach((k) => {
      const bow = new THREE.Mesh(loop, this.ribbonMaterial);
      bow.position.set(k * 0.27, height + 0.12, centerZ);
      bow.rotation.set(Math.PI / 2 - 0.55, 0, k * 0.6);
      bow.scale.set(1, 0.7, 1);
      this.lid.add(bow);
    });
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), this.ribbonMaterial);
    knot.position.set(0, height + 0.1, centerZ);
    this.lid.add(knot);
  }

  setColors(box: string, ribbon: string): void {
    this.boxMaterial.color.set(box);
    this.ribbonMaterial.color.set(ribbon);
  }

  setConfig(config: BoxConfig, instant = false): void {
    this.group.remove(this.pieces);
    this.pieces = new THREE.Group();
    this.group.add(this.pieces);
    const random = seededRandom(config.shape.length * 31 + config.chocolate.length * 7 + config.topping.length);
    for (let i = 0; i < 9; i++) {
      const row = Math.floor(i / 3);
      const col = i % 3;
      const kind = config.shape === 'mixed' ? SHAPE_CYCLE[(row + col) % 3] : config.shape;
      const chocolate = config.chocolate === 'assorted' ? CHOCOLATE_CYCLE[(i + row) % 3] : config.chocolate;
      const piece = makePiece(kind, chocolate, config.topping, 100 + i * 7 + kind.length, 9);
      piece.position.set((col - 1) * CELL, THICK + PIECE_TOP * PIECE_SCALE + 0.01, (row - 1) * CELL);
      piece.rotation.y = (random() - 0.5) * 0.3;
      piece.userData.delay = i * 0.055;
      piece.scale.setScalar(instant ? PIECE_SCALE : 0.0001);
      this.pieces.add(piece);
    }
    this.popTime = instant ? 99 : 0;
  }

  update(dt: number, time: number, state: SceneState, motion: number): void {
    const open = state.chapter > 3.35 && state.chapter < 5.4;
    this.lidAngle += ((open ? LID_OPEN : 0) - this.lidAngle) * (1 - Math.exp(-dt * 3));
    this.lid.rotation.x = this.lidAngle;
    this.popTime += dt;
    this.pieces.children.forEach((piece) => {
      const t = Math.max(0, Math.min(1, (this.popTime - (piece.userData.delay as number)) / 0.5));
      piece.scale.setScalar(PIECE_SCALE * Math.max(0.0001, backOut(t)));
    });
    this.group.rotation.y = Math.sin(time * 0.3) * 0.1 * motion + state.pointerX * 0.18;
  }
}
