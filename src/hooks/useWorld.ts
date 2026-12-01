import { useEffect, useRef, type RefObject } from 'react';
import { prefersReducedMotion } from '../lib/motion';
import { sceneState } from '../three/sceneState';
import { World } from '../three/World';

export function useWorld(canvasRef: RefObject<HTMLCanvasElement>): RefObject<World | null> {
  const worldRef = useRef<World | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let world: World | null = null;
    try {
      world = new World(canvas, {
        motion: prefersReducedMotion() ? 0 : 1,
        small: Math.min(window.innerWidth, window.innerHeight) < 700,
      });
    } catch (error) {
      console.error('3D scene unavailable', error);
    }
    worldRef.current = world;

    let last = performance.now();
    let frame = 0;
    const loop = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      if (world && !document.hidden) world.tick(dt);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const onPointer = (event: PointerEvent) => {
      sceneState.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointerY = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointer);
      world?.dispose();
      worldRef.current = null;
    };
  }, [canvasRef]);

  return worldRef;
}
