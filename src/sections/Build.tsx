import type { EnquiryDraft } from '../content/types';
import { BoxBuilder } from '../features/enquiry/BoxBuilder';

interface BuildProps {
  draft: EnquiryDraft;
  onChange: (draft: EnquiryDraft) => void;
}

export function Build({ draft, onChange }: BuildProps) {
  return (
    <section className="chapter build" id="build" aria-label="Build a box">
      <div className="frame">
        <BoxBuilder draft={draft} onChange={onChange} />
      </div>
    </section>
  );
}
