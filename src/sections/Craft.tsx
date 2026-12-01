import { ShapeIcon, type ShapeName } from '../components/ShapeIcon';
import './Craft.css';

const POINTS: { icon: ShapeName; title: string; text: string }[] = [
  { icon: 'leaf', title: 'Thoughtful combinations', text: 'Chocolate, nuts, dried fruit and petal, balanced piece by piece.' },
  { icon: 'heart', title: 'Made fresh to order', text: 'Every box starts with your enquiry, in small batches.' },
  { icon: 'square', title: 'Gift-ready finishing', text: 'Boxed and ribboned, ready to hand over.' },
];

export function Craft() {
  return (
    <section className="chapter align-right" id="craft" aria-label="Our craft">
      <div className="frame">
        <div className="copy reveal">
          <p className="eyebrow">The beauty is in the details</p>
          <h2 className="h2">
            Not just chocolate. <em>A little expression of art.</em>
          </h2>
          <p className="lede">
            We bring together rich chocolate, carefully chosen toppings and considered presentation to create pieces that feel as special as the
            moments they celebrate.
          </p>
          <ul className="craft-points">
            {POINTS.map((point) => (
              <li key={point.title}>
                <ShapeIcon name={point.icon} />
                <b>{point.title}</b>
                <span>{point.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
