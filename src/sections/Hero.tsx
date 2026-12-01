import { Icon } from '../components/Icon';
import { SplitWords } from '../components/SplitWords';
import { BRAND } from '../content/catalog';
import { scrollToSection } from '../lib/motion';
import './Hero.css';

export function Hero() {
  return (
    <section className="chapter hero" id="hero" aria-label="Introduction">
      <div className="frame">
        <div className="copy">
          <p className="eyebrow rise">A sister-founded chocolate house · {BRAND.city}</p>
          <h1 className="display">
            <SplitWords text="Where chocolate" />
            <em>
              <SplitWords text="meets artistry." offset={2} />
            </em>
          </h1>
          <p className="lede rise">
            Thoughtfully crafted chocolates, finished with beautiful dry-fruit toppings and made for moments worth savouring.
          </p>
          <div className="actions rise">
            <button className="btn solid magnetic" onClick={() => scrollToSection('edit')}>
              Explore the edit <Icon name="arrow" />
            </button>
            <button className="btn ghost magnetic" onClick={() => scrollToSection('build')}>
              Build a box
            </button>
          </div>
          <ul className="hero-meta rise">
            <li>Small batches</li>
            <li>Made to order</li>
            <li>Currently serving {BRAND.city}</li>
          </ul>
        </div>
      </div>
      <div className="scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>
    </section>
  );
}
