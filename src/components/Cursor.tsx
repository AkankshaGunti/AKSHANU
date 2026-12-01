import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/motion';
import './Cursor.css';

const INTERACTIVE = 'button, a, label, select, [data-hover]';

export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || prefersReducedMotion()) return;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let frame = 0;
    let magnet: HTMLElement | null = null;

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      const ring = ringRef.current;
      const target = event.target instanceof Element ? event.target : null;
      if (ring) {
        ring.classList.add('on');
        ring.classList.toggle('big', !!target?.closest(INTERACTIVE));
      }
      const nextMagnet = target?.closest<HTMLElement>('.magnetic') ?? null;
      if (magnet && magnet !== nextMagnet) magnet.style.transform = '';
      magnet = nextMagnet;
      if (magnet) {
        const box = magnet.getBoundingClientRect();
        const dx = (event.clientX - box.left - box.width / 2) * 0.22;
        const dy = (event.clientY - box.top - box.height / 2) * 0.35;
        magnet.style.transform = `translate(${dx}px, ${dy}px)`;
      }
    };
    const follow = () => {
      x += (targetX - x) * 0.2;
      y += (targetY - y) * 0.2;
      if (ringRef.current) ringRef.current.style.transform = `translate(${x}px, ${y}px)`;
      frame = requestAnimationFrame(follow);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    frame = requestAnimationFrame(follow);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="cursor-ring" ref={ringRef} aria-hidden="true" />;
}
