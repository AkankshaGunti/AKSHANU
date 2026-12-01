import * as THREE from 'three';
import type { NutType } from '../../content/types';
import { makeNut } from '../kit/pieces';
import { seededRandom } from '../kit/random';
import { softDiscTexture } from '../kit/textures';

const FLOATER_TYPES: NutType[] = ['pistachio', 'almond', 'cashew', 'raisin', 'rose', 'apricot', 'pistachio', 'almond'];

interface Floater {
  mesh: THREE.Mesh;
  fall: number;
  spinX: number;
  spinY: number;
  phase: number;
}

interface Bokeh {
  sprite: THREE.Sprite;
  base: THREE.Vector3;
  phase: number;
  near: boolean;
  tint: number;
}

export class Atmosphere {
  readonly group = new THREE.Group();
  private readonly floaters: Floater[] = [];
  private readonly bokeh: Bokeh[] = [];
  private readonly dust: THREE.Points;
  private readonly dustMaterial: THREE.PointsMaterial;

  constructor(camera: THREE.Camera, small: boolean) {
    const random = seededRandom(99);
    const floaterCount = small ? 26 : 46;
    for (let i = 0; i < floaterCount; i++) {
      const mesh = makeNut(FLOATER_TYPES[i % FLOATER_TYPES.length], random);
      mesh.scale.setScalar(1.05 + random() * 0.65);
      mesh.position.set((random() * 2 - 1) * 4.2, (random() * 2 - 1) * 2.6, -3.2 + random() * 3.6);
      this.group.add(mesh);
      this.floaters.push({ mesh, fall: 0.06 + random() * 0.12, spinX: (random() - 0.5) * 0.9, spinY: (random() - 0.5) * 0.9, phase: random() * Math.PI * 2 });
    }

    const dustCount = small ? 160 : 320;
    const positions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      positions[i * 3] = (random() * 2 - 1) * 4.5;
      positions[i * 3 + 1] = (random() * 2 - 1) * 3;
      positions[i * 3 + 2] = (random() * 2 - 1) * 3;
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.dustMaterial = new THREE.PointsMaterial({ size: 0.026, transparent: true, opacity: 0.9, depthWrite: false, map: softDiscTexture(), alphaTest: 0.01 });
    this.dust = new THREE.Points(dustGeometry, this.dustMaterial);
    this.group.add(this.dust);

    const bokehCount = small ? 14 : 24;
    for (let i = 0; i < bokehCount; i++) {
      const near = i < bokehCount * 0.45;
      const material = new THREE.SpriteMaterial({
        map: softDiscTexture(),
        transparent: true,
        opacity: near ? 0.22 + random() * 0.18 : 0.18 + random() * 0.22,
        depthWrite: false,
        fog: false,
      });
      const sprite = new THREE.Sprite(material);
      if (near) {
        sprite.position.set((random() * 2 - 1) * 1.5, (random() * 2 - 1) * 0.95, -1.3 - random() * 1.2);
        sprite.scale.setScalar(0.12 + random() * 0.3);
      } else {
        sprite.position.set((random() * 2 - 1) * 9, (random() * 2 - 1) * 5.5, -14 - random() * 8);
        sprite.scale.setScalar(0.7 + random() * 1.6);
      }
      camera.add(sprite);
      this.bokeh.push({ sprite, base: sprite.position.clone(), phase: random() * Math.PI * 2, near, tint: i % 3 });
    }
  }

  setColors(gold: string, glow: string, accent2: string): void {
    this.dustMaterial.color.set(gold);
    const tints = [gold, glow, accent2];
    this.bokeh.forEach((b) => b.sprite.material.color.set(tints[b.tint]));
  }

  update(dt: number, time: number, focus: THREE.Vector3, chapter: number, motion: number): void {
    this.group.position.lerp(focus, 1 - Math.exp(-dt * 2.2));
    const rain = Math.max(0, 1 - Math.abs(chapter - 1) * 1.4);
    this.floaters.forEach((f) => {
      f.mesh.position.y -= (f.fall + rain * 1.1) * dt * motion;
      f.mesh.position.x += Math.sin(time * 0.4 + f.phase) * 0.0015 * motion;
      f.mesh.rotation.x += f.spinX * dt * motion;
      f.mesh.rotation.y += f.spinY * dt * motion;
      if (f.mesh.position.y < -2.6) f.mesh.position.y = 2.6;
    });
    this.dust.rotation.y = time * 0.02 * motion;
    this.dust.position.y = Math.sin(time * 0.2) * 0.1 * motion;
    this.bokeh.forEach((b) => {
      b.sprite.position.x = b.base.x + Math.sin(time * 0.15 + b.phase) * (b.near ? 0.08 : 0.5) * motion;
      b.sprite.position.y = b.base.y + Math.cos(time * 0.12 + b.phase) * (b.near ? 0.05 : 0.3) * motion;
    });
  }
}
