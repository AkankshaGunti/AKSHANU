import { Icon } from '../components/Icon';
import { BRAND } from '../content/catalog';
import { scrollToSection } from '../lib/motion';
import { generalEnquiryMessage, whatsappLink } from '../lib/whatsapp';
import './Enquire.css';

export function Enquire() {
  return (
    <section className="chapter enquire" id="enquire" aria-label="Enquire">
      <div className="frame">
        <div className="copy reveal">
          <p className="eyebrow">A thoughtful gift starts here</p>
          <h2 className="h2">
            Make a moment <em>more memorable.</em>
          </h2>
          <p className="lede">Tell us what you have in mind. We currently take made-to-order enquiries for {BRAND.city}.</p>
          <div className="actions">
            <a className="btn solid magnetic" href={whatsappLink(generalEnquiryMessage())} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" /> Enquire on WhatsApp
            </a>
            <button className="btn ghost magnetic" onClick={() => scrollToSection('build')}>
              Build a box first <Icon name="arrow" />
            </button>
            <a className="btn ghost magnetic" href={BRAND.instagram} target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" /> Instagram
            </a>
          </div>
          <p className="small">Orders are confirmed only after availability, pricing and delivery details are agreed.</p>
        </div>
      </div>
    </section>
  );
}
