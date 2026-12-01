import { Icon } from '../components/Icon';
import { ShapeIcon } from '../components/ShapeIcon';
import { CONCEPTS } from '../content/catalog';
import type { Concept } from '../content/types';
import './Edit.css';

interface EditProps {
  activeIndex: number;
  onSelect: (index: number) => void;
  onEnquire: (concept: Concept) => void;
}

const total = String(CONCEPTS.length).padStart(2, '0');

export function Edit({ activeIndex, onSelect, onEnquire }: EditProps) {
  const concept = CONCEPTS[activeIndex];
  return (
    <section className="pinned edit align-right" id="edit" aria-label="The AKSHANU edit">
      <div className="pin">
        <div className="frame">
          <div className="copy">
            <p className="eyebrow">The AKSHANU edit</p>
            <h2 className="h2">
              Little works of <em>chocolate art.</em>
            </h2>
            <div className="edit-detail" key={activeIndex}>
              <p className="edit-tag">{concept.tag}</p>
              <h3 className="edit-name">{concept.name}</h3>
              <p className="lede">{concept.description}</p>
              <p className="edit-shown">{concept.shown}</p>
            </div>
            <div className="actions">
              <button className="btn solid magnetic" onClick={() => onEnquire(concept)}>
                Enquire about this <Icon name="arrow" />
              </button>
              <span className="edit-count" aria-live="polite">
                {String(activeIndex + 1).padStart(2, '0')} / {total}
              </span>
            </div>
            <ul className="edit-list">
              {CONCEPTS.map((c, i) => (
                <li key={c.name}>
                  <button aria-current={i === activeIndex} onClick={() => onSelect(i)}>
                    <ShapeIcon name={c.shape} />
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
            <p className="small">Six launch concepts. Recipes, sizes, ingredients, allergens, prices and availability are confirmed before orders open.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
