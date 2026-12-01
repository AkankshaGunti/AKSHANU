import { BRAND } from '../content/catalog';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <b>{BRAND.name}</b>
        <span>Artisan chocolates · Where chocolate meets artistry.</span>
        <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        <span>© {BRAND.name}. Made with care.</span>
      </div>
    </footer>
  );
}
