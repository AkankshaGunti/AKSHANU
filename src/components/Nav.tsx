import { useEffect, useState } from 'react';
import { BRAND, CHAPTERS } from '../content/catalog';
import { scrollToSection } from '../lib/motion';
import { Icon } from './Icon';
import './Nav.css';

interface NavProps {
  chapter: number;
  dark: boolean;
  menuOpen: boolean;
  onToggleTheme: () => void;
  onToggleMenu: () => void;
}

const LINKS = CHAPTERS.slice(1, 6);

export function Nav({ chapter, dark, menuOpen, onToggleTheme, onToggleMenu }: NavProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav${scrolled || menuOpen ? ' solid' : ''}`}>
      <div className="nav-inner">
        <button className="nav-logo" onClick={() => scrollToSection('hero')} aria-label={`${BRAND.name}, back to top`}>
          {BRAND.name}
        </button>
        <nav className="nav-links" aria-label="Sections">
          {LINKS.map((link, i) => (
            <button key={link.id} aria-current={chapter === i + 1} onClick={() => scrollToSection(link.id)}>
              {link.label}
            </button>
          ))}
        </nav>
        <div className="nav-tools">
          <button className="icon-btn" onClick={onToggleTheme} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} data-hover>
            <Icon name={dark ? 'sun' : 'moon'} />
          </button>
          <button className="btn solid magnetic nav-enquire" onClick={() => scrollToSection('enquire')}>
            Enquire
          </button>
          <button className="icon-btn nav-menu" onClick={onToggleMenu} aria-label="Open menu" aria-expanded={menuOpen}>
            <Icon name="menu" />
          </button>
        </div>
      </div>
    </header>
  );
}
