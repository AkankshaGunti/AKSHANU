import { CHAPTERS } from '../content/catalog';
import { scrollToSection } from '../lib/motion';
import './MobileMenu.css';

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const tabIndex = open ? 0 : -1;
  return (
    <div className={`mobile-menu${open ? ' on' : ''}`} aria-hidden={!open}>
      {CHAPTERS.slice(1).map((chapter) => (
        <button
          key={chapter.id}
          className="mobile-menu-link"
          tabIndex={tabIndex}
          onClick={() => {
            onClose();
            scrollToSection(chapter.id);
          }}
        >
          {chapter.label}
        </button>
      ))}
      <div className="mobile-menu-row">
        <button className="btn ghost" tabIndex={tabIndex} onClick={onClose}>
          Close menu
        </button>
      </div>
    </div>
  );
}
