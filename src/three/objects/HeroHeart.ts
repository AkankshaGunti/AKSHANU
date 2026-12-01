import * as THREE from 'three';
import { SEAM_STATES } from '../../content/catalog';
import { CHOCOLATE_COLORS } from '../palette';
import { pieceGeometry, toppingSpots } from '../kit/geometry';
import { makeNut, restOnTop } from '../kit/pieces';
import { pick, seededRandom } from '../kit/random';
import { contactShadow } from '../kit/textures';
import { createSeamMaterial, type SeamUniforms } from '../seamMaterial';
import type { SceneState } from '../sceneState';

interface SeamSpot {
  coord: number;
  meshes: THREE.Mesh[];
}

const TILT = 0.8;

export class HeroHeart {
  readonly group = new THREE.Group();
  readonly shadow = contactShadow(3, 0.55);
  private readonly tilt = new THREE.Group();
  private readonly uniforms: SeamUniforms;
  private readonly spots: SeamSpot[];

  constructor() {
    const shape = pieceGeometry('heart');
    const { material, uniforms } = createSeamMaterial(shape.zMin, shape.zMax);
    this.uniforms = uniforms;

    const piece = new THREE.Group();
    piece.add(new THREE.Mesh(shape.geometry, material));
    piece.scale.setScalar(1.15);
    this.tilt.rotation.x = TILT;
    this.tilt.add(piece);
    this.group.add(this.tilt);

    const random = seededRandom(7);
    this.spots = toppingSpots('heart', 16, random, 0.8, 0.16).map((spot) => ({
      coord: (shape.zMax - spot.z) / (shape.zMax - shape.zMin),
      meshes: SEAM_STATES.map((state, i) => {
        const type = pick(state.mix, random);
        const nut = makeNut(type, random);
        restOnTop(nut, type, spot.x, spot.z);
        nut.visible = i === 0;
        piece.add(nut);
        return nut;
      }),
    }));

    this.shadow.position.set(0, -1.2, -0.2);
  }

  setVisible(visible: boolean): void {
    this.group.visible = visible;
    this.shadow.visible = visible;
  }

  setShadowOpacity(opacity: number): void {
    this.shadow.material.opacity = opacity;
  }

  update(time: number, state: SceneState, motion: number): void {
    const segmentFloat = state.seam * (SEAM_STATES.length - 1);
    const segment = Math.min(SEAM_STATES.length - 2, Math.floor(segmentFloat));
    const local = Math.min(1, segmentFloat - segment);
    const split = -0.06 + local * 1.12;
    const u = this.uniforms;
    u.uSplit.value = split;
    u.uA.value.set(CHOCOLATE_COLORS[SEAM_STATES[segment].chocolate]);
    u.uB.value.set(CHOCOLATE_COLORS[SEAM_STATES[segment + 1].chocolate]);
    const sweeping = state.seam > 0.002 && state.seam < 0.998;
    u.uGlow.value = sweeping ? Math.min(1, Math.sin(Math.PI * Math.max(0, local)) * 3) : 0;

    this.spots.forEach((spot) => {
      const showing = spot.coord < split ? segment + 1 : segment;
      spot.meshes.forEach((mesh, i) => (mesh.visible = i === showing));
    });

    this.group.rotation.y = Math.sin(time * 0.35) * 0.45 * motion + state.pointerX * 0.4 + state.seam * Math.PI * 0.4;
    this.group.position.y = Math.sin(time * 0.9) * 0.06 * motion;
    this.tilt.rotation.x = TILT - state.pointerY * 0.15;
  }
}
