import * as THREE from 'three';

const SOFTBOXES: [number, [number, number, number], [number, number, number]][] = [
  [0xfff2de, [0, 7, 0], [9, 0.2, 9]],
  [0xffe0b8, [-7, 2, 2], [0.2, 5, 7]],
  [0xffffff, [7, 3, -2], [0.2, 4, 6]],
  [0xd9a86a, [0, 2, -8], [10, 4, 0.2]],
  [0x6a4a36, [0, -5, 0], [24, 0.2, 24]],
];

export function createStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0x231a14);
  const box = new THREE.BoxGeometry(1, 1, 1);
  SOFTBOXES.forEach(([color, position, scale]) => {
    const mesh = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color }));
    mesh.position.set(...position);
    mesh.scale.set(...scale);
    studio.add(mesh);
  });
  const texture = pmrem.fromScene(studio, 0.04).texture;
  pmrem.dispose();
  return texture;
}
