import { scrollToSection } from '../lib/motion';

export function Story() {
  return (
    <section className="chapter align-right" id="story" aria-label="Our story">
      <div className="frame">
        <div className="copy reveal">
          <p className="eyebrow">Two sisters. One sweet idea.</p>
          <h2 className="h2">
            A shared love for <em>beautiful little things.</em>
          </h2>
          <p className="lede">
            AKSHANU brings together two sisters and a shared love for creating thoughtful chocolate experiences. Our name carries a piece of both of
            us; our chocolates bring a little artistry to everyday treats and meaningful gifts.
          </p>
          <div className="actions">
            <button className="btn ghost magnetic" onClick={() => scrollToSection('enquire')}>
              Say hello to AKSHANU
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
