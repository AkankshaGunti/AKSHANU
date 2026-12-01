import * as THREE from 'three';
import type { BoxConfig } from '../content/types';
import type { SceneTokens } from '../lib/theme';
import { ANCHORS, cameraKeys, type CameraKey } from './cameraKeys';
import { createStudioEnvironment } from './kit/environment';
import { Atmosphere } from './objects/Atmosphere';
import { CollectionRing } from './objects/CollectionRing';
import { GiftBox } from './objects/GiftBox';
import { HeroHeart } from './objects/HeroHeart';
import { Sisters } from './objects/Sisters';
import { sceneState } from './sceneState';

export interface WorldOptions {
  motion: number;
  small: boolean;
}

interface CameraRig {
  position: THREE.Vector3;
  target: THREE.Vector3;
  shiftX: number;
  shiftY: number;
  fov: number;
}

export class World {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(32, 1, 0.05, 120);
  private readonly hemi = new THREE.HemisphereLight(0xfff4e6, 0x2a1a12, 0.7 * Math.PI);
  private readonly key = new THREE.DirectionalLight(0xfff0dc, 2.1 * Math.PI);
  private readonly rim = new THREE.DirectionalLight(0xd9b27a, 1.7 * Math.PI);
  private readonly fog = new THREE.Fog(0x000000, 10, 36);
  private readonly hero = new HeroHeart();
  private readonly ring = new CollectionRing(ANCHORS.collection);
  private readonly box = new GiftBox(ANCHORS.box);
  private readonly sisters = new Sisters(ANCHORS.sisters);
  private readonly atmosphere: Atmosphere;
  private keys: CameraKey[] = cameraKeys(1);
  private readonly rig: CameraRig;
  private width = 1;
  private height = 1;
  private time = 0;
  private readonly onResize = () => this.resize();

  constructor(
    canvas: HTMLCanvasElement,
    private readonly options: WorldOptions,
  ) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.setClearColor(0x000000, 0);

    this.scene.fog = this.fog;
    this.scene.environment = createStudioEnvironment(this.renderer);
    this.scene.add(this.camera);
    this.key.position.set(3, 5, 4);
    this.rim.position.set(-4, 2.5, -3);
    this.scene.add(this.hemi, this.key, this.rim);

    this.atmosphere = new Atmosphere(this.camera, options.small);
    this.scene.add(this.hero.group, this.hero.shadow, this.ring.group, this.box.group, this.sisters.group, this.atmosphere.group);

    const first = this.keys[0];
    this.rig = { position: first.position.clone(), target: first.target.clone(), shiftX: first.shiftX, shiftY: first.shiftY, fov: first.fov };
    this.resize();
    window.addEventListener('resize', this.onResize);
  }

  resize(): void {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.renderer.setSize(this.width, this.height, false);
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    this.keys = cameraKeys(this.camera.aspect);
  }

  applyTheme(tokens: SceneTokens): void {
    this.fog.color.set(tokens.background);
    this.atmosphere.setColors(tokens.gold, tokens.glow, tokens.accent2);
    this.box.setColors(tokens.box, tokens.accent);
    this.hemi.intensity = (tokens.dark ? 0.55 : 1.05) * Math.PI;
    this.key.intensity = (tokens.dark ? 2.2 : 1.8) * Math.PI;
    this.rim.intensity = (tokens.dark ? 2 : 1.2) * Math.PI;
    this.renderer.toneMappingExposure = tokens.dark ? 1.08 : 1;
    this.hero.setShadowOpacity(tokens.dark ? 0.7 : 0.38);
  }

  setBox(config: BoxConfig, instant = false): void {
    this.box.setConfig(config, instant);
  }

  tick(dt: number): void {
    const time = (this.time += dt);
    const motion = this.options.motion;
    const state = sceneState;
    const chapter = Math.max(0, Math.min(this.keys.length - 1, state.chapter));
    this.updateCamera(dt, time, chapter, motion);

    this.hero.update(time, state, motion);
    this.ring.update(dt, time, state, motion);
    this.box.update(dt, time, state, motion);
    this.sisters.update(dt, time, state, motion);
    this.atmosphere.update(dt, time, this.rig.target, chapter, motion);

    this.hero.setVisible(chapter < 3.2);
    this.ring.group.visible = chapter > 2.15 && chapter < 4.7;
    this.box.group.visible = chapter > 3.15 && chapter < 5.7;
    this.sisters.group.visible = chapter > 4.2;

    this.renderer.render(this.scene, this.camera);
  }

  private updateCamera(dt: number, time: number, chapter: number, motion: number): void {
    const i = Math.min(this.keys.length - 2, Math.floor(chapter));
    const u = chapter - i;
    const e = u * u * (3 - 2 * u);
    const a = this.keys[i];
    const b = this.keys[i + 1];
    const position = a.position.clone().lerp(b.position, e);
    const target = a.target.clone().lerp(b.target, e);
    position.x += sceneState.pointerX * 0.28 + Math.sin(time * 0.27) * 0.06 * motion;
    position.y += sceneState.pointerY * 0.16 + Math.cos(time * 0.21) * 0.05 * motion;

    const k = 1 - Math.exp(-dt * 3.4);
    const rig = this.rig;
    rig.position.lerp(position, k);
    rig.target.lerp(target, k);
    rig.shiftX += (a.shiftX + (b.shiftX - a.shiftX) * e - rig.shiftX) * k;
    rig.shiftY += (a.shiftY + (b.shiftY - a.shiftY) * e - rig.shiftY) * k;
    rig.fov += (a.fov + (b.fov - a.fov) * e - rig.fov) * k;

    this.camera.position.copy(rig.position);
    this.camera.lookAt(rig.target);
    if (Math.abs(this.camera.fov - rig.fov) > 0.001) {
      this.camera.fov = rig.fov;
      this.camera.updateProjectionMatrix();
    }
    this.camera.setViewOffset(this.width, this.height, -rig.shiftX * this.width, rig.shiftY * this.height, this.width, this.height);
  }

  dispose(): void {
    window.removeEventListener('resize', this.onResize);
    this.renderer.dispose();
  }
}
