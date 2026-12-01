import * as THREE from 'three';
import type { Chocolate, NutType } from '../../content/types';
import { CHOCOLATE_COLORS, NUT_COLORS } from '../palette';

const chocolateCache = new Map<Chocolate, THREE.MeshPhysicalMaterial>();
const nutCache = new Map<NutType, THREE.MeshStandardMaterial>();

export function chocolateMaterial(chocolate: Chocolate): THREE.MeshPhysicalMaterial {
  let material = chocolateCache.get(chocolate);
  if (!material) {
    material = new THREE.MeshPhysicalMaterial({
      color: CHOCOLATE_COLORS[chocolate],
      roughness: chocolate === 'white' ? 0.42 : 0.3,
      clearcoat: 0.65,
      clearcoatRoughness: 0.28,
    });
    chocolateCache.set(chocolate, material);
  }
  return material;
}

export function nutMaterial(type: NutType): THREE.MeshStandardMaterial {
  let material = nutCache.get(type);
  if (!material) {
    const roughness = type === 'raisin' ? 0.45 : type === 'rose' ? 0.75 : type === 'gold' ? 0.28 : 0.6;
    material = new THREE.MeshStandardMaterial({
      color: NUT_COLORS[type],
      roughness,
      metalness: type === 'gold' ? 1 : 0,
    });
    nutCache.set(type, material);
  }
  return material;
}
