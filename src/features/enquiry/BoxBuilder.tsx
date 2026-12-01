import { useRef, useState } from 'react';
import { Icon } from '../../components/Icon';
import { ShapeIcon } from '../../components/ShapeIcon';
import type { BoxConfig, EnquiryDraft, Occasion } from '../../content/types';
import { copyText } from '../../lib/clipboard';
import { whatsappLink } from '../../lib/whatsapp';
import { buildEnquiryMessage } from './enquiryMessage';
import { CHOCOLATE_OPTIONS, OCCASIONS, SHAPE_OPTIONS, TOPPING_OPTIONS, type OptionGroup } from './options';
import './BoxBuilder.css';

interface BoxBuilderProps {
  draft: EnquiryDraft;
  onChange: (draft: EnquiryDraft) => void;
}

function ChoiceGroup<K extends keyof BoxConfig>({ group, value, onPick }: { group: OptionGroup<K>; value: BoxConfig[K]; onPick: (v: BoxConfig[K]) => void }) {
  return (
    <fieldset>
      <legend>{group.legend}</legend>
      <div className="chips">
        {group.options.map((option) => {
          const id = `box-${group.key}-${option.value}`;
          return (
            <span key={option.value}>
              <input type="radio" id={id} name={`box-${group.key}`} checked={value === option.value} onChange={() => onPick(option.value)} />
              <label htmlFor={id} data-hover>
                {option.icon && <ShapeIcon name={option.icon} />}
                {option.label}
              </label>
            </span>
          );
        })}
      </div>
    </fieldset>
  );
}

export function BoxBuilder({ draft, onChange }: BoxBuilderProps) {
  const [status, setStatus] = useState('');
  const messageRef = useRef<HTMLParagraphElement>(null);
  const message = buildEnquiryMessage(draft);
  const set = <K extends keyof EnquiryDraft>(key: K, value: EnquiryDraft[K]) => onChange({ ...draft, [key]: value });

  const copy = async () => {
    const result = await copyText(message, messageRef.current);
    setStatus(result === 'copied' ? 'Copied.' : 'Selected. Copy it with your keyboard.');
  };

  return (
    <form className="box-builder reveal" onSubmit={(e) => e.preventDefault()}>
      <p className="eyebrow">Make it yours</p>
      <h2 className="h2">
        Build a box, <em>your way.</em>
      </h2>
      <ChoiceGroup group={SHAPE_OPTIONS} value={draft.shape} onPick={(v) => set('shape', v)} />
      <ChoiceGroup group={CHOCOLATE_OPTIONS} value={draft.chocolate} onPick={(v) => set('chocolate', v)} />
      <ChoiceGroup group={TOPPING_OPTIONS} value={draft.topping} onPick={(v) => set('topping', v)} />
      <div className="field">
        <label htmlFor="box-occasion">Occasion</label>
        <select id="box-occasion" value={draft.occasion} onChange={(e) => set('occasion', e.target.value as Occasion)}>
          {OCCASIONS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="message" aria-live="polite">
        <span className="message-label">Your WhatsApp enquiry</span>
        <p ref={messageRef}>{message}</p>
      </div>
      <div className="copy-row">
        <a className="btn solid magnetic" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> Send on WhatsApp
        </a>
        <button type="button" className="btn ghost magnetic" onClick={copy}>
          Copy message
        </button>
        <span className="copy-status" role="status">
          {status}
        </span>
      </div>
      <p className="small">This is an enquiry, not a confirmed order. We confirm availability and pricing with you.</p>
    </form>
  );
}
