import type { RefObject } from 'react';
import { Icon } from '../components/Icon';
import { SEAM_STATES } from '../content/catalog';
import { CHOCOLATE_COLORS } from '../three/palette';
import './Seam.css';

interface SeamProps {
  activeIndex: number;
  barRef: RefObject<HTMLElement>;
}

export function Seam({ activeIndex, barRef }: SeamProps) {
  return (
    <section className="pinned seam" id="seam" aria-label="One heart, every chocolate">
      <div className="pin">
        <div className="frame">
          <div className="copy">
            <p className="eyebrow">One heart, every chocolate</p>
            <h2 className="h2">
              Dark, milk or white. <em>The same hand-finished heart.</em>
            </h2>
            <p className="lede">Keep scrolling and the heart is repainted, from tip to top, with its toppings changing as the seam passes.</p>
            <ol className="seam-rail">
              {SEAM_STATES.map((state, i) => (
                <li key={state.name} className={i === activeIndex ? 'on' : ''}>
                  <span className="seam-dot" style={{ background: CHOCOLATE_COLORS[state.chocolate] }} />
                  <b>{state.name}</b>
                  <span>{state.toppings}</span>
                </li>
              ))}
            </ol>
            <div className="seam-bar" aria-hidden="true">
              <i ref={barRef} />
            </div>
            <p className="seam-hint">
              <Icon name="scroll" /> Scroll to repaint
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
