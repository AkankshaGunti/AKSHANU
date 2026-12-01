import { useEffect, useRef, type RefObject } from 'react';
import './SceneLayers.css';

function noiseDataUrl(size = 160): string {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  const image = ctx.createImageData(size, size);
  for (let i = 0; i < image.data.length; i += 4) {
    const v = (Math.random() * 255) | 0;
    image.data[i] = image.data[i + 1] = image.data[i + 2] = v;
    image.data[i + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

export function SceneLayers({ canvasRef }: { canvasRef: RefObject<HTMLCanvasElement> }) {
  const grainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (grainRef.current) grainRef.current.style.backgroundImage = `url(${noiseDataUrl()})`;
  }, []);

  return (
    <>
      <div className="scene-backdrop" aria-hidden="true" />
      <canvas className="scene-canvas" ref={canvasRef} aria-hidden="true" />
      <div className="scene-vignette" aria-hidden="true" />
      <div className="scene-grain" ref={grainRef} aria-hidden="true" />
    </>
  );
}
