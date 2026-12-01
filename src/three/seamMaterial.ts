import * as THREE from 'three';
import { SEAM_GLOW_COLOR } from './palette';

export interface SeamUniforms {
  uSplit: { value: number };
  uA: { value: THREE.Color };
  uB: { value: THREE.Color };
  uMin: { value: number };
  uMax: { value: number };
  uGlow: { value: number };
  uGlowColor: { value: THREE.Color };
}

const VERTEX_PRELUDE = 'varying float vZ;\n';
const FRAGMENT_PRELUDE = `varying float vZ;
uniform float uSplit;
uniform vec3 uA;
uniform vec3 uB;
uniform float uMin;
uniform float uMax;
uniform float uGlow;
uniform vec3 uGlowColor;
`;

const COLOR_CHUNK = `#include <color_fragment>
float seamCoord = (uMax - vZ) / (uMax - uMin);
float seamDistance = seamCoord - uSplit;
float seamMix = 1.0 - smoothstep(-0.005, 0.005, seamDistance);
diffuseColor.rgb = mix(uA, uB, seamMix);`;

const EMISSIVE_CHUNK = `#include <emissivemap_fragment>
totalEmissiveRadiance += uGlowColor * (1.0 - smoothstep(0.0, 0.016, abs(seamDistance))) * uGlow * 3.0;`;

export function createSeamMaterial(zMin: number, zMax: number): { material: THREE.MeshPhysicalMaterial; uniforms: SeamUniforms } {
  const uniforms: SeamUniforms = {
    uSplit: { value: -0.1 },
    uA: { value: new THREE.Color() },
    uB: { value: new THREE.Color() },
    uMin: { value: zMin },
    uMax: { value: zMax },
    uGlow: { value: 0 },
    uGlowColor: { value: new THREE.Color(SEAM_GLOW_COLOR) },
  };
  const material = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.25 });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = VERTEX_PRELUDE + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvZ = position.z;');
    shader.fragmentShader =
      FRAGMENT_PRELUDE +
      shader.fragmentShader.replace('#include <color_fragment>', COLOR_CHUNK).replace('#include <emissivemap_fragment>', EMISSIVE_CHUNK);
  };
  return { material, uniforms };
}
