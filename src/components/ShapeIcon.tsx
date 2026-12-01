export type ShapeName = 'heart' | 'medallion' | 'square' | 'mixed' | 'leaf';

export function ShapeIcon({ name }: { name: ShapeName }) {
  return (
    <svg className="shape-icon" aria-hidden="true">
      <use href={`#sh-${name}`} />
    </svg>
  );
}

export function ShapeSymbols() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <symbol id="sh-heart" viewBox="0 0 24 24">
        <path d="M12 21.2s-7.6-4.6-9.7-9.3C.8 8.4 3 4.3 6.8 4.3c2.2 0 3.7 1.2 5.2 3.1 1.5-1.9 3-3.1 5.2-3.1 3.8 0 6 4.1 4.5 7.6-2.1 4.7-9.7 9.3-9.7 9.3z" />
      </symbol>
      <symbol id="sh-medallion" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9.5" />
      </symbol>
      <symbol id="sh-square" viewBox="0 0 24 24">
        <rect x="3" y="3" width="18" height="18" rx="4.5" />
      </symbol>
      <symbol id="sh-mixed" viewBox="0 0 24 24">
        <circle cx="7" cy="7.5" r="4.5" />
        <rect x="13" y="3" width="8.5" height="8.5" rx="2" />
        <path d="M12 22s-5.2-3.1-6.6-6.3c-1-2.4.5-5 3-5 1.5 0 2.5.8 3.6 2.1 1.1-1.3 2.1-2.1 3.6-2.1 2.5 0 4 2.6 3 5C17.2 18.9 12 22 12 22z" />
      </symbol>
      <symbol id="sh-leaf" viewBox="0 0 24 24">
        <path d="M4 20c0-9 6-15 16-16-1 10-7 16-16 16zm0 0l9-9" />
      </symbol>
    </svg>
  );
}
